import { Color, LinearSRGBColorSpace } from "three";

/**
 * A design token's colour with its exact sRGB values. The frame shader writes colours out as they
 * are (no colour-space conversion), so they must not be converted to linear on the way in either.
 */
export function tokenColour(value: string): Color {
  return new Color().setStyle(value.trim(), LinearSRGBColorSpace);
}
