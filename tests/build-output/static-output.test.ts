import { createHash } from "node:crypto";
import { access, readFile, readdir, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { ANATOMY, BEATS } from "../../app/content/anatomy.ts";
import { COMPANY } from "../../app/content/company.ts";
import { EXHIBITION } from "../../app/content/exhibition.ts";
import { EXHIBITION_RELEASES } from "../../config/exhibition-releases.ts";
import { HOME } from "../../app/content/home.ts";
import { PROJECTS } from "../../app/content/projects.ts";
import { SERVICES } from "../../app/content/services.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

// Run through `npm run test:build`, which builds first.
const CLIENT_DIR = join(import.meta.dirname, "..", "..", "build", "client");
// Only the not-found page is kept out of search; every other page names its address on the real domain.
const NOT_FOUND_ROBOTS_META = '<meta name="robots" content="noindex, nofollow"/>';
const SITE = "https://www.johnosbornrenovations.com";
const KIB = 1024;

function countRobotsMetas(html: string): number {
  return html.split('<meta name="robots"').length - 1;
}
// Server code and its key names (Phase 6) must never reach the browser.
const FORBIDDEN_IN_BROWSER_OUTPUT = [
  "process.env",
  "SUPABASE",
  "service_role",
  "sk_live",
  "RESEND_API_KEY",
  "INTAKE_HASH_SECRET",
  "CRON_SECRET",
  "accept_estimate_request",
  "createSignedUploadUrl",
  "PostgrestClient",
  "StorageClient",
  "REL-2026-001",
  "REL-2026-002",
  "REL-2026-003",
];

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => relative(CLIENT_DIR, join(entry.parentPath, entry.name)).split(sep).join("/"));
}

function readClientFile(path: string): Promise<string> {
  return readFile(join(CLIENT_DIR, path), "utf8");
}

describe("static build output", () => {
  it("publishes exactly the authorized gallery variants and no release metadata", async () => {
    const files = await listFiles(CLIENT_DIR);
    const expected = Object.values(EXHIBITION_RELEASES).flatMap((release) => Object.entries(release.files));
    expect(files.filter((file) => file.startsWith("work/gallery/") && !file.endsWith(".html")).sort()).toEqual(
      expected.map(([path]) => path.slice(1)).sort(),
    );
    for (const [path, digest] of expected) {
      expect(createHash("sha256").update(await readFile(join(CLIENT_DIR, path))).digest("hex")).toBe(digest);
    }
    const forbidden = ["exhibition-ready", ...Object.values(EXHIBITION_RELEASES).map((release) => release.authorization), ...expected.map(([, digest]) => digest)];
    for (const file of files.filter((file) => /\.(?:js|html|css|json|data)$/.test(file))) {
      const content = await readClientFile(file);
      for (const value of forbidden) {
        expect(content.includes(value), file + " leaks build-only exhibition data").toBe(false);
      }
    }
  });

  it("prerenders the selected photo, honest captions, native collection and full-size links", async () => {
    for (const [index, category] of EXHIBITION.entries()) {
      const featured = category.photos.find((photo) => photo.id === category.featuredPhotoId);
      if (featured === undefined) throw new Error("Missing feature");
      const paths = ["work/gallery/" + category.slug + "/index.html", ...(index === 0 ? ["work/index.html"] : [])];
      for (const path of paths) {
        const html = await readClientFile(path);
        expect(html).toContain('data-displayed-photo="' + featured.id + '"');
        expect(html).toContain('src="' + featured.photo.src + '"');
        expect(html).toContain(featured.caption);
        // Only a collection linked to a service offers it.
        if (category.service === null) expect(html).not.toContain(">Explore this service");
        else expect(html).toContain('href="/services#' + category.service + '"');
        for (const photo of category.photos) {
          expect(html).toContain('href="' + photo.large.src + '"');
          expect(html).toContain(photo.caption);
          // The strip shows every photo, the current one included; only the featured photo is shown large.
          // A collection of one photo has no strip.
          if (category.photos.length > 1) expect(html).toContain('src="' + photo.thumbnail.src + '"');
          else expect(html).not.toContain('src="' + photo.thumbnail.src + '"');
          if (photo.id !== featured.id) {
            expect(html).not.toContain('src="' + photo.photo.src + '"');
            expect(html).not.toContain('src="' + photo.large.src + '"');
          }
        }
        for (const other of EXHIBITION) expect(html).toContain('href="/work/gallery/' + other.slug + '"');
        // A category page's own link is the current page; on the /work index the shown collection is
        // only the current item of the set, because the link leads to another page.
        const current = [...html.matchAll(/<a [^>]*aria-current="([^"]+)"[^>]*href="([^"]+)"/g)].map((match) => [match[1], match[2]]);
        expect(current).toEqual([[path === "work/index.html" ? "true" : "page", "/work/gallery/" + category.slug]]);
        expect(html).not.toContain('role="slider"');
      }
    }
  });

  it("keeps the gallery out of home media and initial JS while making the real Work nav available", async () => {
    const home = await readClientFile("index.html");
    expect(home).toContain('href="/work"');
    for (const category of EXHIBITION) {
      for (const photo of category.photos) {
        expect(home).not.toContain(photo.photo.src);
        expect(home).not.toContain(photo.caption);
      }
    }
    const chunks = [...new Set([...home.matchAll(/"(\/assets\/[^"]+\.js)"/g)].map((match) => match[1] ?? ""))];
    for (const path of chunks) {
      const code = await readClientFile(path.slice(1));
      for (const category of EXHIBITION) {
        for (const photo of category.photos) expect(code, path).not.toContain(photo.photo.src);
      }
    }
  });

  it("keeps each gallery page's first download within budget, with every strip thumbnail lazy", async () => {
    for (const [index, category] of EXHIBITION.entries()) {
      for (const path of ["work/gallery/" + category.slug + "/index.html", ...(index === 0 ? ["work/index.html"] : [])]) {
        const html = await readClientFile(path);
        const refs = (pattern: RegExp): string[] => [...new Set([...html.matchAll(pattern)].map((match) => (match[1] ?? "").replace(/^\//, "")))];
        let javascript = 0;
        for (const script of refs(/"(\/assets\/[^"]+\.js)"/g)) {
          const code = await readFile(join(CLIENT_DIR, script));
          // The wall's three.js loads only on demand, never in a gallery page's first download.
          expect(code.toString("utf8"), path + " " + script).not.toContain("WebGLRenderer");
          javascript += gzipSync(code).length;
        }
        expect(javascript, path + " initial JS gzip").toBeLessThanOrEqual(200 * KIB);
        // First download (Chris, 17 December 2026): fonts, the surface textures and the featured photo at
        // its largest candidate. Strip thumbnails stream in after first paint, so each must be lazy.
        const thumbnails = new Set(category.photos.map((photo) => photo.thumbnail.src));
        for (const tag of html.match(/<img [^>]*>/g) ?? []) {
          const src = /src="([^"]+)"/.exec(tag)?.[1] ?? "";
          if (thumbnails.has(src)) expect(tag, path + " " + src).toContain('loading="lazy"');
        }
        const media = new Set([...refs(/<img [^>]*src="([^"]+)"/g), ...refs(/<link rel="icon" href="([^"]+)"/g)]
          .filter((src) => !thumbnails.has("/" + src)));
        const featured = category.photos.find((photo) => photo.id === category.featuredPhotoId);
        if (featured === undefined) throw new Error("Missing feature");
        media.delete(featured.photo.src.slice(1));
        media.add(featured.large.src.slice(1));
        for (const sheet of refs(/<link rel="stylesheet" href="([^"]+)"/g)) {
          const css = await readClientFile(sheet);
          for (const match of css.matchAll(/url\((\/assets\/[^)]+)\)/g)) {
            const url = (match[1] ?? "").slice(1);
            if (url.endsWith(".woff2") ||
              (/granite-1800-[^/]+\.jpg$/.test(url) && /class="[^"]*material-(?:granite|graphite)/.test(html)) ||
              (/concrete-1800-[^/]+\.jpg$/.test(url) && /class="[^"]*material-(?:paper|concrete)/.test(html))) media.add(url);
          }
        }
        let bytes = 0;
        for (const resource of media) bytes += (await stat(join(CLIENT_DIR, resource))).size;
        expect(bytes, path + " first-download media").toBeLessThanOrEqual(500 * KIB);
      }
    }
  });

  it("prerenders the complete services schedule without a renderer and within its first-download budgets", async () => {
    const html = await readClientFile("services/index.html");
    const refs = (pattern: RegExp): string[] => [...new Set([...html.matchAll(pattern)].map((match) => (match[1] ?? "").replace(/^\//, "")))];
    for (const service of SERVICES) {
      expect(html.match(new RegExp(`<article[^>]*id="${service.slug}"`, "g")), service.slug).toHaveLength(1);
      expect(html).toContain(service.summary);
    }
    // Section 3 publishes only the lead face tree in the static response. All services retain
    // their actual summaries and four reading alternatives; other geometry is projected on selection.
    expect(html.match(/data-specimen-board=""/g)).toHaveLength(1);
    expect(html).toContain('data-specimen="bathrooms"');
    expect(html.match(/data-detail-for="/g)).toHaveLength(SERVICES.length);
    for (const service of SERVICES) expect(html).toContain(`data-detail-for="${service.slug}"`);
    expect(html).not.toContain("<canvas");
    const pending = refs(/"(\/assets\/[^"]+\.js)"/g);
    const initial = new Set<string>();
    let javascript = 0;
    while (pending.length > 0) {
      const script = pending.pop() ?? "";
      if (initial.has(script)) continue;
      initial.add(script);
      const code = await readFile(join(CLIENT_DIR, script));
      expect(code.toString("utf8"), script).not.toContain("WebGLRenderer");
      javascript += gzipSync(code).length;
      pending.push(...[...code.toString("utf8").matchAll(/(?:\bfrom|\bimport)\s*["']\.\/([^"']+\.js)["']/g)].map((match) => `assets/${match[1] ?? ""}`));
    }
    expect(initial.size).toBeGreaterThan(0);
    expect(javascript, "services initial JS gzip").toBeLessThanOrEqual(200 * KIB);

    const media = new Set([...refs(/<img [^>]*src="([^"]+)"/g), ...refs(/<link rel="icon" href="([^"]+)"/g)]);
    for (const sheet of refs(/<link rel="stylesheet" href="([^"]+)"/g)) {
      const css = await readClientFile(sheet);
      for (const match of css.matchAll(/url\((\/assets\/[^)]+)\)/g)) {
        const url = (match[1] ?? "").slice(1);
        if (url.endsWith(".woff2") || /(?:granite|concrete)-1800-[^/]+\.jpg$/.test(url)) media.add(url);
      }
    }
    let bytes = 0;
    for (const resource of media) bytes += (await stat(join(CLIENT_DIR, resource))).size;
    expect(bytes, "services first-download media").toBeLessThanOrEqual(500 * KIB);
  });

  it("home is complete static HTML", async () => {
    const html = await readClientFile("index.html");
    expect(html).toMatch(/<h1 class="[^"]*">TEAMWORK MAKES THE DREAM WORK\.<\/h1>/);
    expect(html).toContain("I show up. I will return your call");
    for (const heading of [HOME.services.heading, HOME.process.heading, HOME.contact.heading]) {
      expect(html, heading).toContain(heading.replaceAll("'", "&#x27;"));
    }
    expect(html).toContain('<html lang="en">');
    expect(countRobotsMetas(html)).toBe(0);
  });

  it("home carries the Anatomy of a Build as text, with no 3D in the page itself", async () => {
    const html = await readClientFile("index.html");
    for (const beat of BEATS) {
      expect(html, beat.id).toContain(beat.title);
    }
    expect(html).toContain(ANATOMY.caption);
    expect(html).toContain('aria-label="Blueprint of the house"');
    expect(html).not.toContain("<canvas");
  });

  it("prerenders the disclosed responsive completed-house still and links to the real Anatomy chapter", async () => {
    const html = await readClientFile("index.html");
    const opening = html.indexOf('id="opening"');
    const anatomy = html.indexOf('id="anatomy-of-a-build"');
    expect(opening).toBeGreaterThanOrEqual(0);
    expect(anatomy).toBeGreaterThan(opening);
    const hero = html.slice(opening, anatomy);
    expect(hero).toContain('alt="Illustration of the completed Anatomy house with lit windows and porch light"');
    expect(hero).toContain('src="/anatomy/opening-720.webp"');
    expect(hero).toContain('/anatomy/opening-720.webp 720w, /anatomy/opening-1440.webp 1440w');
    expect(hero).toContain("Architectural illustration, not an actual Osborn project.</figcaption></figure>");
    expect(hero).toContain('href="#anatomy-of-a-build"');
    expect(hero).not.toContain("<canvas");
    expect(hero.match(/<img\b/g)).toHaveLength(1);
  });

  it("not-found page is a root 404.html", async () => {
    const html = await readClientFile("404.html");
    expect(html).toMatch(/<h1 class="[^"]*">Page not found<\/h1>/);
    expect(html).toContain('href="/"');
    expect(html).toContain(NOT_FOUND_ROBOTS_META);
    expect(countRobotsMetas(html)).toBe(1);
    expect(await exists(join(CLIENT_DIR, "404"))).toBe(false);
    expect(await exists(join(CLIENT_DIR, "__spa-fallback.html"))).toBe(false);
  });

  it("only published HTML documents are emitted", async () => {
    const htmlFiles = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".html")).sort();
    const portfolio = PRERENDERED_PATHS.filter((path) => path.startsWith("/work")).map((path) => `${path.slice(1)}/index.html`);
    expect(htmlFiles).toEqual(
      [
        "404.html",
        "about/index.html",
        "accessibility/index.html",
        "index.html",
        "privacy/index.html",
        "services/index.html",
        ...portfolio,
      ].sort(),
    );
  });

  it("gives every page its own title and shows the phone and registration", async () => {
    const htmlFiles = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".html"));
    const titles = new Set<string>();
    for (const file of htmlFiles) {
      const html = await readClientFile(file);
      const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
      expect(title, `${file} title`).toBeDefined();
      titles.add(title ?? "");
      expect(html, `${file} registration`).toContain(`PA Home Improvement Contractor Registration ${COMPANY.registration}`);
      expect(html, `${file} phone`).toContain(`href="tel:${COMPANY.phone.tel}"`);
      expect(html, `${file} phone text`).toContain(COMPANY.phone.display);
    }
    expect(titles.size, "unique titles").toBe(htmlFiles.length);
  });

  it("opens every page except the 404 to search, each with its one address on the real domain", async () => {
    for (const path of PRERENDERED_PATHS.filter((entry) => entry !== "/404")) {
      const file = path === "/" ? "index.html" : `${path.slice(1)}/index.html`;
      const html = await readClientFile(file);
      expect(countRobotsMetas(html), `${file} robots`).toBe(0);
      const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]*)"\/>/g)].map((match) => match[1]);
      expect(canonicals, `${file} canonical`).toEqual([`${SITE}${path}`]);
    }
    const notFound = await readClientFile("404.html");
    expect(notFound).toContain(NOT_FOUND_ROBOTS_META);
    expect(notFound).not.toContain('rel="canonical"');
  });

  it("lists every public page, and only those, in the sitemap that robots.txt points to", async () => {
    const sitemap = await readClientFile("sitemap.xml");
    const listed = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
    expect(listed).toEqual(PRERENDERED_PATHS.filter((path) => path !== "/404").map((path) => `${SITE}${path}`));
    expect(await readClientFile("robots.txt")).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  });

  it("gives every page except the 404 its own description", async () => {
    const pages = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".html") && file !== "404.html");
    const descriptions = new Set<string>();
    for (const file of pages) {
      const html = await readClientFile(file);
      const found = [...html.matchAll(/<meta name="description" content="([^"]*)"\/>/g)].map((m) => m[1] ?? "");
      expect(found, `${file} descriptions`).toHaveLength(1);
      expect(found[0], `${file} description`).not.toBe("");
      descriptions.add(found[0] ?? "");
    }
    expect(descriptions.size, "unique descriptions").toBe(pages.length);
  });

  it("makes no claim John has not confirmed", async () => {
    // Whole words, so "decorating" or "upstairs" never trip it.
    const forbidden = /\b(licensed|licenced|fully insured|bbb|accredited|ratings?|stars?)\b/i;
    for (const file of (await listFiles(CLIENT_DIR)).filter((name) => name.endsWith(".html"))) {
      const html = await readClientFile(file);
      expect(html, `${file} claim`).not.toMatch(forbidden);
      expect(html, `${file} review link`).not.toMatch(/href="\/review/);
    }
  });

  it("shows John's email in every contact block and in the home page's business details", async () => {
    for (const file of ["index.html", "about/index.html", "services/index.html"]) {
      expect(await readClientFile(file), file).toContain('href="mailto:john@johnosbornrenovations.com"');
    }
    const match = /<script type="application\/ld\+json">([^<]+)<\/script>/.exec(await readClientFile("index.html"));
    const parsed: unknown = JSON.parse(match?.[1] ?? "null");
    expect(parsed).toMatchObject({ email: "john@johnosbornrenovations.com" });
  });

  it("describes the business for search engines on the home page only", async () => {
    const ldJson = /<script type="application\/ld\+json">([^<]+)<\/script>/;
    const match = ldJson.exec(await readClientFile("index.html"));
    expect(match, "home JSON-LD").not.toBeNull();
    const parsed: unknown = JSON.parse(match?.[1] ?? "null");
    expect(parsed).toMatchObject({ "@type": "HomeAndConstructionBusiness", telephone: COMPANY.phone.tel });
    for (const file of ["about/index.html", "services/index.html", "privacy/index.html", "accessibility/index.html", "404.html"]) {
      expect(await readClientFile(file), file).not.toMatch(ldJson);
    }
  });

  it("serves every font from this site and never from a font host", async () => {
    const files = await listFiles(CLIENT_DIR);
    for (const file of files.filter((name) => name.endsWith(".css"))) {
      const css = await readClientFile(file);
      for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
        const url = (match[1] ?? "").replace(/["']/g, "");
        expect(url.startsWith("/assets/") || url.startsWith("data:"), `${file}: ${url}`).toBe(true);
      }
    }
    for (const file of files) {
      const content = await readClientFile(file);
      for (const host of ["fonts.googleapis", "fonts.gstatic", "@import url(http"]) {
        expect(content.includes(host), `${file} contains ${host}`).toBe(false);
      }
    }
    expect(files.some((name) => /^assets\/antonio-latin-700-normal-.*\.woff2$/.test(name))).toBe(true);
    expect(files.some((name) => /^assets\/hanken-grotesk-latin-wght-normal-.*\.woff2$/.test(name))).toBe(true);
  });

  it("publishes the favicon and home-screen icon", async () => {
    expect(await exists(join(CLIENT_DIR, "favicon.png"))).toBe(true);
    expect(await exists(join(CLIENT_DIR, "apple-touch-icon.png"))).toBe(true);
  });

  it("keeps the home page within its size budgets", async () => {
    const html = await readClientFile("index.html");
    const referenced = (pattern: RegExp): string[] =>
      [...new Set([...html.matchAll(pattern)].map((m) => (m[1] ?? "").replace(/^\//, "")))];
    let javascript = 0;
    for (const file of referenced(/"(\/assets\/[^"]+\.js)"/g)) {
      javascript += gzipSync(await readFile(join(CLIENT_DIR, file))).length;
    }
    expect(javascript, "initial JavaScript, gzip").toBeLessThanOrEqual(200 * KIB);

    // Fonts and images a first visit can download: every woff2 file (browsers skip the .woff
    // fallbacks), the desktop size of every texture (the larger of each pair), every initial <img> on the
    // page and the favicon. Tested below-fold exhibit photos have a separate deferred budget. The apple-touch-icon is left out: iOS fetches it only when the page is
    // added to the Home Screen.
    let media = 0;
    for (const image of referenced(/<img [^>]*src="([^"]+)"/g)) {
      if (image.startsWith("services/exhibits/")) {
        // Do not classify any other lazy image as deferred without an explicit, tested contract.
        const tag = [...html.matchAll(/<img [^>]*>/g)].find((match) => match[0].includes(`src="/${image}"`))?.[0] ?? "";
        expect(tag).toContain('loading="lazy"');
        expect(html).not.toMatch(/<link[^>]+rel="preload"[^>]+services\/exhibits\//);
        continue;
      }
      if (image.startsWith("textures/sawdust-")) {
        // Decoration behind the Anatomy chapters (Chris, 2026-12-24): lazy in every chapter, own caps below.
        const tags = [...html.matchAll(/<img [^>]*>/g)].filter((match) => match[0].includes(`src="/${image}"`));
        for (const [tag] of tags) expect(tag).toContain('loading="lazy"');
        expect(html).not.toMatch(/<link[^>]+rel="preload"[^>]+textures\/sawdust-/);
        continue;
      }
      media += (await stat(join(CLIENT_DIR, image))).size;
    }
    for (const icon of referenced(/<link rel="icon" href="([^"]+)"/g)) {
      media += (await stat(join(CLIENT_DIR, icon))).size;
    }
    expect(referenced(/<img [^>]*src="([^"]+)"/g).length, "header wordmark counted").toBeGreaterThan(0);
    for (const sheet of referenced(/<link rel="stylesheet" href="([^"]+)"/g)) {
      const css = await readClientFile(sheet);
      const urls = new Set([...css.matchAll(/url\((\/assets\/[^)]+)\)/g)].map((m) => (m[1] ?? "").slice(1)));
      for (const url of urls) {
        if (url.endsWith(".woff2") || /-1800-[^/]+\.jpg$/.test(url)) {
          media += (await stat(join(CLIENT_DIR, url))).size;
        }
      }
    }
    // The approved color opening still is the sole addition to the original 500 KiB budget.
    // Count the largest responsive candidate, not just the fallback src used by the HTML parser.
    const openingFallback = (await stat(join(CLIENT_DIR, "anatomy/opening-720.webp"))).size;
    const openingLarge = (await stat(join(CLIENT_DIR, "anatomy/opening-1440.webp"))).size;
    expect(media - openingFallback, "initial fonts and images excluding the approved opening").toBeLessThanOrEqual(500 * KIB);
    expect(media - openingFallback + Math.max(openingFallback, openingLarge), "initial fonts and images including the opening, Chris-approved 560 KiB").toBeLessThanOrEqual(560 * KIB);
  });

  it("contains nothing from the local navigation review build", async () => {
    expect(await exists(join(CLIENT_DIR, "review"))).toBe(false);
    for (const file of await listFiles(CLIENT_DIR)) {
      const content = await readClientFile(file);
      expect(content.includes("review/navigation"), `${file} mentions review/navigation`).toBe(false);
      expect(content.includes("Navigation review"), `${file} mentions Navigation review`).toBe(false);
      expect(content.includes("review/anatomy"), `${file} mentions review/anatomy`).toBe(false);
      expect(content.includes("review/work"), `${file} mentions review/work`).toBe(false);
      expect(content.includes("review/detail-room"), `${file} mentions review/detail-room`).toBe(false);
      expect(content.includes("Detail Room specimen review"), `${file} includes specimen review content`).toBe(false);
      if (file.endsWith(".html") && file !== "services/index.html") {
        expect(content.includes("data-specimen-board"), `${file} includes a public specimen outside Services`).toBe(false);
      }
    }
  });

  it("sets no cookies and loads no outside scripts, as the Privacy page says", async () => {
    for (const file of await listFiles(CLIENT_DIR)) {
      const content = await readClientFile(file);
      if (file.endsWith(".js")) {
        expect(content.includes("document.cookie"), `${file} uses document.cookie`).toBe(false);
      }
      if (file.endsWith(".html")) {
        expect(content, `${file} loads an outside script`).not.toMatch(/<script[^>]+src="(https?:)?\/\//);
      }
    }
  });

  it("keeps the 3D out of the home page's first download, in one chunk within its budget", async () => {
    const files = await listFiles(CLIENT_DIR);
    const js = files.filter((file) => file.endsWith(".js"));
    const threeChunks: string[] = [];
    for (const file of js) {
      if ((await readClientFile(file)).includes("WebGLRenderer")) {
        threeChunks.push(file);
      }
    }
    expect(threeChunks, "chunks with three.js").toHaveLength(1);
    const [chunk] = threeChunks;
    const size = gzipSync(await readFile(join(CLIENT_DIR, chunk ?? ""))).length;
    expect(size, "3D chunk, gzip").toBeLessThanOrEqual(250 * KIB);

    // Everything the home page loads up front: the files its HTML names and their static imports.
    const html = await readClientFile("index.html");
    const pending = [...new Set([...html.matchAll(/"\/(assets\/[^"]+\.js)"/g)].map((m) => m[1] ?? ""))];
    const initial = new Set<string>();
    while (pending.length > 0) {
      const file = pending.pop() ?? "";
      if (initial.has(file)) {
        continue;
      }
      initial.add(file);
      const code = await readClientFile(file);
      const statics = [...code.matchAll(/(?:\bfrom|\bimport)\s*["']\.\/([^"']+\.js)["']/g)].map((m) => `assets/${m[1] ?? ""}`);
      pending.push(...statics);
    }
    expect(initial.size).toBeGreaterThan(0);
    expect([...initial], "initial home JavaScript").not.toContain(chunk);
  });

  it("ships a still picture of every stage in two sizes, plus only the approved opening still in prerendered HTML", async () => {
    for (const beat of BEATS) {
      for (const width of [720, 1440]) {
        const file = join(CLIENT_DIR, "anatomy", `${beat.id}-${String(width)}.webp`);
        expect(await exists(file), file).toBe(true);
        expect((await stat(file)).size, file).toBeLessThanOrEqual(120 * KIB);
      }
    }
    for (const width of [720, 1440]) {
      const file = join(CLIENT_DIR, "anatomy", `opening-${String(width)}.webp`);
      expect(await exists(file), file).toBe(true);
      expect((await stat(file)).size, file).toBeLessThanOrEqual(68 * KIB);
    }
    for (const file of (await listFiles(CLIENT_DIR)).filter((name) => name.endsWith(".html"))) {
      const html = await readClientFile(file);
      const anatomyFiles = [...new Set(html.match(/\/anatomy\/[\w-]+\.webp/g) ?? [])].sort();
      expect(anatomyFiles, file).toEqual(file === "index.html" ? ["/anatomy/opening-1440.webp", "/anatomy/opening-720.webp"] : []);
    }
  });

  it("publishes only the three responsive homepage photos, with a bounded deferred media budget", async () => {
    const html = await readClientFile("index.html");
    const exhibitFiles = (await listFiles(CLIENT_DIR)).filter((file) => file.startsWith("services/exhibits/"));
    expect(exhibitFiles.sort()).toEqual([
      "services/exhibits/basement-1440.webp", "services/exhibits/basement-720.webp",
      "services/exhibits/bathroom-1440.webp", "services/exhibits/bathroom-720.webp",
      "services/exhibits/kitchen-1440.webp", "services/exhibits/kitchen-720.webp",
    ]);
    let largest = 0;
    for (const name of ["basement", "bathroom", "kitchen"]) {
      const small = `services/exhibits/${name}-720.webp`;
      const large = `services/exhibits/${name}-1440.webp`;
      const smallBytes = (await stat(join(CLIENT_DIR, small))).size;
      const largeBytes = (await stat(join(CLIENT_DIR, large))).size;
      expect(smallBytes).toBeLessThanOrEqual(60 * KIB);
      expect(largeBytes).toBeLessThanOrEqual(120 * KIB);
      largest += Math.max(smallBytes, largeBytes);
      expect(html).toContain(`src="/${small}"`);
      expect(html.toLowerCase()).toContain(`srcset="/${small} 720w, /${large} 1440w"`);
    }
    expect(largest).toBeLessThanOrEqual(300 * KIB);
  });

  it("ships two sawdust pictures for the seven Anatomy chapters, decorative, lazy and small", async () => {
    const names = ["sawdust-a-1040.webp", "sawdust-b-1040.webp"];
    expect((await listFiles(CLIENT_DIR)).filter((file) => file.startsWith("textures/")).sort()).toEqual(names.map((name) => `textures/${name}`));
    let bytes = 0;
    for (const name of names) bytes += (await stat(join(CLIENT_DIR, "textures", name))).size;
    expect(bytes, "both sawdust pictures").toBeLessThanOrEqual(180 * KIB);
    const html = await readClientFile("index.html");
    const tags = [...html.matchAll(/<img [^>]*src="\/textures\/sawdust-[^>]*>/g)].map((match) => match[0]);
    expect(tags).toHaveLength(BEATS.length);
    for (const tag of tags) {
      expect(tag).toContain('alt=""');
      expect(tag).toContain('loading="lazy"');
    }
  });

  it("lists every image slot still waiting for its photo, and shows Image coming soon nowhere else", async () => {
    const pending: string[] = [];
    for (const file of (await listFiles(CLIENT_DIR)).filter((name) => name.endsWith(".html"))) {
      const html = await readClientFile(file);
      for (const match of html.matchAll(/data-image-pending="([^"]*)"/g)) {
        pending.push(`${file}: ${match[1] ?? ""}`);
      }
      const slots = (html.match(/data-image-pending="/g) ?? []).length;
      const words = (html.match(/>Image coming soon</g) ?? []).length;
      expect(words, `${file}: "Image coming soon" outside an image slot`).toBe(slots);
    }
    // No slot is waiting (John's portrait arrived 2026-12-24). List a new waiting slot here as "<file>: <label>".
    expect(pending.sort()).toEqual([]);
    expect(await exists(join(CLIENT_DIR, "about", "john-osborn-720.webp")), "John's portrait").toBe(true);
  });

  it.runIf(PROJECTS.length === 0 && EXHIBITION.length === 0)("publishes no portfolio while there are no projects or gallery collections", async () => {
    expect(await exists(join(CLIENT_DIR, "work"))).toBe(false);
    for (const file of (await listFiles(CLIENT_DIR)).filter((name) => name.endsWith(".html"))) {
      const html = await readClientFile(file);
      expect(html.includes('href="/work'), `${file} links to /work`).toBe(false);
      expect(html.includes("Our Work"), `${file} shows Our Work`).toBe(false);
    }
  });

  it("ships no source maps", async () => {
    const maps = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".map"));
    expect(maps).toEqual([]);
  });

  it("no environment or server-only values reach the browser", async () => {
    const files = await listFiles(CLIENT_DIR);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const content = await readClientFile(file);
      for (const forbidden of FORBIDDEN_IN_BROWSER_OUTPUT) {
        expect(content.includes(forbidden), `${file} contains ${forbidden}`).toBe(false);
      }
    }
  });
});
