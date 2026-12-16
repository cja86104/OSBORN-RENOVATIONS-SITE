import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BeforeAfter } from "../../app/components/work/BeforeAfter.tsx";
import { clampPosition, gestureIntent, keyStep, positionFromPointer } from "../../app/components/work/comparison.ts";
import type { Photo } from "../../app/content/photos.ts";

// Test-only data: describes no real job.
const BEFORE: Photo = { src: "/work/test/before-720.webp", width: 720, height: 480, alt: "Test before photo" };
const AFTER: Photo = { src: "/work/test/after-720.webp", width: 720, height: 480, alt: "Test after photo" };

describe("comparison position", () => {
  it("stays between 0 and 100", () => {
    expect(clampPosition(-10)).toBe(0);
    expect(clampPosition(140)).toBe(100);
    expect(clampPosition(37.5)).toBe(37.5);
  });

  it("follows the pointer across the image and stops at its edges (Review Focus 3)", () => {
    expect(positionFromPointer(150, 100, 200)).toBe(25);
    expect(positionFromPointer(400, 100, 200)).toBe(100);
    expect(positionFromPointer(20, 100, 200)).toBe(0);
    expect(positionFromPointer(150, 100, 0)).toBe(50);
  });

  it("moves by keyboard: arrows 5, Page Up and Page Down 25, Home and End to the ends", () => {
    expect(keyStep("ArrowRight", 50)).toBe(55);
    expect(keyStep("ArrowUp", 50)).toBe(55);
    expect(keyStep("ArrowLeft", 50)).toBe(45);
    expect(keyStep("ArrowDown", 50)).toBe(45);
    expect(keyStep("PageUp", 50)).toBe(75);
    expect(keyStep("PageDown", 50)).toBe(25);
    expect(keyStep("Home", 50)).toBe(0);
    expect(keyStep("End", 50)).toBe(100);
    expect(keyStep("ArrowRight", 98)).toBe(100);
    expect(keyStep("ArrowLeft", 2)).toBe(0);
    expect(keyStep("Enter", 50)).toBeNull();
  });
});

describe("touch gestures", () => {
  it("leaves a mostly vertical swipe to the page and takes a mostly sideways one", () => {
    expect(gestureIntent(2, 3)).toBe("undecided");
    expect(gestureIntent(4, 20)).toBe("scroll");
    expect(gestureIntent(-20, 4)).toBe("drag");
    expect(gestureIntent(12, 12)).toBe("scroll");
  });
});

describe("before and after", () => {
  it("shows both photos, a slider at the middle and the caption", () => {
    const html = renderToString(<BeforeAfter before={BEFORE} after={AFTER} caption="Test caption." />);
    expect(html).toContain('alt="Test before photo"');
    expect(html).toContain('alt="Test after photo"');
    expect(html).toContain('role="slider"');
    expect(html).toContain('aria-label="Before and after"');
    expect(html).toContain('aria-valuemin="0"');
    expect(html).toContain('aria-valuemax="100"');
    expect(html).toContain('aria-valuenow="50"');
    expect(html).toContain('aria-valuetext="50% before, 50% after"');
    expect(html).toMatch(/role="slider"[^>]*tabindex="0"|tabindex="0"[^>]*role="slider"/);
    expect(html).toMatch(/<figcaption[^>]*>Test caption.<\/figcaption>/);
  });

  it("keeps the handle fully inside the photo at either end", () => {
    const html = renderToString(<BeforeAfter before={BEFORE} after={AFTER} caption="Test caption." />);
    expect(html).toContain("left:clamp(calc(var(--tap-target) / 2), 50%, calc(100% - var(--tap-target) / 2))");
  });

  it("tells the browser how wide the photos show, so a phone does not download the largest size", () => {
    const wide = { ...BEFORE, srcSet: "/work/test/before-720.webp 720w, /work/test/before-1440.webp 1440w" };
    const html = renderToString(<BeforeAfter before={wide} after={{ ...wide, alt: "After" }} caption="Test caption." />);
    expect((html.match(/sizes="/g) ?? []).length).toBe(2);
  });

  it("clips each photo to its own side of the divider, so neither shows through the other", () => {
    const html = renderToString(<BeforeAfter before={BEFORE} after={AFTER} caption="Test caption." />);
    expect(html).toMatch(/clip-path:inset\(0 50% 0 0\)[^>]*src="\/work\/test\/before-720.webp"/);
    expect(html).toMatch(/clip-path:inset\(0 0 0 50%\)[^>]*src="\/work\/test\/after-720.webp"/);
  });
});
