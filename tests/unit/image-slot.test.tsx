import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ImageSlot } from "../../app/components/content/ImageSlot.tsx";
import { IMAGE_COMING_SOON, type Photo } from "../../app/content/photos.ts";

const PHOTO: Photo = { src: "/work/test/after-720.webp", width: 720, height: 480, alt: "Finished kitchen with white cabinets" };

describe("image slot", () => {
  it("says exactly Image coming soon", () => {
    expect(IMAGE_COMING_SOON).toBe("Image coming soon");
  });

  it("shows Image coming soon with its label when no photo is supplied", () => {
    const html = renderToString(<ImageSlot photo={null} label="Photo of John Osborn" shape="portrait" />);
    expect(html).toContain(">Image coming soon<");
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Image coming soon: Photo of John Osborn"');
    expect(html).toContain('data-image-pending="Photo of John Osborn"');
    expect(html).not.toContain("<img");
  });

  it("shows the photo with its alt, size and caption when supplied", () => {
    const html = renderToString(<ImageSlot photo={PHOTO} label="After" shape="landscape" caption="The finished kitchen." />);
    expect(html).toMatch(/<img[^>]*src="\/work\/test\/after-720.webp"/);
    expect(html).toMatch(/<img[^>]*alt="Finished kitchen with white cabinets"/);
    expect(html).toMatch(/<img[^>]*width="720"[^>]*height="480"|<img[^>]*height="480"[^>]*width="720"/);
    expect(html).toMatch(/<img[^>]*loading="lazy"/);
    expect(html).toMatch(/<figcaption[^>]*>The finished kitchen.<\/figcaption>/);
    expect(html).not.toContain("data-image-pending");
    expect(html).not.toContain(IMAGE_COMING_SOON);
  });

  it("passes how wide the photo shows along with its sizes, and only when there are sizes", () => {
    const sized = { ...PHOTO, srcSet: "/work/test/after-720.webp 720w, /work/test/after-1440.webp 1440w" };
    expect(renderToString(<ImageSlot photo={sized} label="After" shape="landscape" sizes="50vw" />)).toMatch(/<img[^>]*sizes="50vw"/);
    expect(renderToString(<ImageSlot photo={PHOTO} label="After" shape="landscape" sizes="50vw" />)).not.toContain("sizes=");
  });

  it("captions a waiting slot too, so the caption is ready when the photo arrives", () => {
    const html = renderToString(<ImageSlot photo={null} label="After" shape="landscape" caption="The finished kitchen." />);
    expect(html).toMatch(/<figcaption[^>]*>The finished kitchen.<\/figcaption>/);
  });
});
