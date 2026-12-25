import { describe, expect, it } from "vitest";
import {
  collectionFrame,
  hasModifierKey,
  isPlainPrimaryClick,
  neighbourId,
  photoPosition,
  photoSearch,
  resolvePhoto,
  stripFocusTarget,
} from "../../app/components/work/filmstrip.ts";
import { exhibitionCategory, type ExhibitionCategory } from "../../app/content/exhibition.ts";
import { galleryPosition } from "../../app/content/work.ts";

function bathrooms(): ExhibitionCategory {
  const category = exhibitionCategory("bathrooms");
  if (category === undefined) throw new Error("bathrooms collection missing");
  return category;
}

// Curated order begins: freestanding-tub (featured), windowed-shower, mosaic-niche, blue-double-vanity, vessel-sink.
describe("filmstrip selection", () => {
  it("resolves a requested photo within its own collection, otherwise the featured photo", () => {
    expect(resolvePhoto(bathrooms(), null).id).toBe("freestanding-tub");
    expect(resolvePhoto(bathrooms(), "mosaic-niche").id).toBe("mosaic-niche");
    expect(resolvePhoto(bathrooms(), "blue-island").id).toBe("freestanding-tub");
    expect(resolvePhoto(bathrooms(), "../x").id).toBe("freestanding-tub");
    expect(resolvePhoto(bathrooms(), "").id).toBe("freestanding-tub");
  });

  it("steps through the curated order and stops at both ends", () => {
    expect(neighbourId(bathrooms(), "freestanding-tub", -1)).toBeNull();
    const last = bathrooms().photos.at(-1);
    if (last === undefined) throw new Error("bathrooms collection empty");
    expect(neighbourId(bathrooms(), last.id, 1)).toBeNull();
    expect(neighbourId(bathrooms(), "mosaic-niche", -1)).toBe("windowed-shower");
    expect(neighbourId(bathrooms(), "mosaic-niche", 1)).toBe("blue-double-vanity");
    expect(neighbourId(bathrooms(), "unknown", 1)).toBeNull();
  });

  it("reports a 1-based position and the collection size", () => {
    const total = bathrooms().photos.length;
    expect(photoPosition(bathrooms(), "windowed-shower")).toEqual({ index: 2, total });
    expect(photoPosition(bathrooms(), "unknown")).toEqual({ index: 0, total });
    expect(galleryPosition(2, 5)).toBe("Photo 2 of 5");
  });

  it("moves focus within the strip with arrows, Home and End only, without wrapping", () => {
    expect(stripFocusTarget("ArrowRight", 4, 5)).toBe(4);
    expect(stripFocusTarget("ArrowRight", 1, 5)).toBe(2);
    expect(stripFocusTarget("ArrowLeft", 0, 5)).toBe(0);
    expect(stripFocusTarget("ArrowLeft", 3, 5)).toBe(2);
    expect(stripFocusTarget("Home", 3, 5)).toBe(0);
    expect(stripFocusTarget("End", 0, 5)).toBe(4);
    expect(stripFocusTarget("ArrowDown", 1, 5)).toBeNull();
    expect(stripFocusTarget("Enter", 1, 5)).toBeNull();
  });

  it("treats only an unmodified primary click as a selection", () => {
    const plain = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };
    expect(isPlainPrimaryClick(plain)).toBe(true);
    expect(isPlainPrimaryClick({ ...plain, button: 1 })).toBe(false);
    expect(isPlainPrimaryClick({ ...plain, metaKey: true })).toBe(false);
    expect(isPlainPrimaryClick({ ...plain, ctrlKey: true })).toBe(false);
    expect(isPlainPrimaryClick({ ...plain, shiftKey: true })).toBe(false);
    expect(isPlainPrimaryClick({ ...plain, altKey: true })).toBe(false);
  });

  it("frames a whole collection the same way, portrait if any of its photos is", () => {
    const frame = (service: string): string => {
      const category = exhibitionCategory(service);
      if (category === undefined) throw new Error(service + " missing");
      return collectionFrame(category);
    };
    // Every collection holds at least one portrait photo; without its portraits, one is landscape.
    const other = exhibitionCategory("other-work");
    if (other === undefined) throw new Error("other-work missing");
    const landscapes = other.photos.filter((entry) => entry.photo.width > entry.photo.height);
    expect(landscapes.length).toBeGreaterThan(0);
    expect(collectionFrame({ ...other, photos: landscapes })).toBe("landscape");
    expect(frame("other-work")).toBe("portrait");
    expect(frame("kitchens")).toBe("portrait");
    expect(frame("bathrooms")).toBe("portrait");
    expect(frame("basements")).toBe("portrait");
  });

  it("recognises any modifier key, so the strip leaves browser shortcuts alone", () => {
    const none = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false };
    expect(hasModifierKey(none)).toBe(false);
    expect(hasModifierKey({ ...none, altKey: true })).toBe(true);
    expect(hasModifierKey({ ...none, ctrlKey: true })).toBe(true);
    expect(hasModifierKey({ ...none, metaKey: true })).toBe(true);
    expect(hasModifierKey({ ...none, shiftKey: true })).toBe(true);
  });

  it("writes the chosen photo to the address, keeping other parameters and leaving the featured photo bare", () => {
    expect(photoSearch(new URLSearchParams("utm=1"), bathrooms(), "mosaic-niche").toString()).toBe("utm=1&photo=mosaic-niche");
    expect(photoSearch(new URLSearchParams("photo=mosaic-niche"), bathrooms(), "freestanding-tub").toString()).toBe("");
    const current = new URLSearchParams("photo=mosaic-niche");
    photoSearch(current, bathrooms(), "vessel-sink");
    expect(current.toString()).toBe("photo=mosaic-niche");
  });
});
