// Public-safe content only. P2 publishes only the separately release-validated derivatives.
import type { Photo } from "./photos.ts";

export interface ExhibitionPhoto {
  readonly id: string;
  readonly label: string;
  readonly caption: string;
  readonly photo: Photo;
  readonly thumbnail: Photo;
  readonly large: Photo;
}

export interface ExhibitionCategory {
  readonly service: string;
  readonly featuredPhotoId: string;
  readonly photos: readonly ExhibitionPhoto[];
}

/** Ordered collections and explicitly chosen lead photos. These are not project case studies. */
export const EXHIBITION: readonly ExhibitionCategory[] = [
  {
    "service": "kitchens",
    "featuredPhotoId": "blue-island",
    "photos": [
      {
        "id": "blue-island",
        "label": "Blue island and white cabinetry",
        "caption": "A broad island, glass-front cabinets and a tiled backsplash.",
        "photo": {
          "src": "/work/gallery/kitchens/blue-island-720.webp",
          "srcSet": "/work/gallery/kitchens/blue-island-720.webp 720w, /work/gallery/kitchens/blue-island-1428.webp 1428w",
          "width": 720,
          "height": 541,
          "alt": "A kitchen with white cabinets, blue island, glass cabinet fronts and stainless steel appliances."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/blue-island-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A kitchen with white cabinets, blue island, glass cabinet fronts and stainless steel appliances."
        },
        "large": {
          "src": "/work/gallery/kitchens/blue-island-1428.webp",
          "width": 1428,
          "height": 1072,
          "alt": "A kitchen with white cabinets, blue island, glass cabinet fronts and stainless steel appliances."
        }
      },
      {
        "id": "wood-and-white",
        "label": "Wood and white cabinets",
        "caption": "Two-tone cabinetry and a long worktop with pendant lighting.",
        "photo": {
          "src": "/work/gallery/kitchens/wood-and-white-720.webp",
          "srcSet": "/work/gallery/kitchens/wood-and-white-720.webp 720w, /work/gallery/kitchens/wood-and-white-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "Wood-tone base cabinetry, white upper cabinets, pendant lights and a veined countertop."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/wood-and-white-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "Wood-tone base cabinetry, white upper cabinets, pendant lights and a veined countertop."
        },
        "large": {
          "src": "/work/gallery/kitchens/wood-and-white-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "Wood-tone base cabinetry, white upper cabinets, pendant lights and a veined countertop."
        }
      },
      {
        "id": "patterned-backsplash",
        "label": "Patterned backsplash",
        "caption": "Patterned tile, an apron-front sink and illuminated prep surfaces.",
        "photo": {
          "src": "/work/gallery/kitchens/patterned-backsplash-720.webp",
          "srcSet": "/work/gallery/kitchens/patterned-backsplash-720.webp 720w, /work/gallery/kitchens/patterned-backsplash-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "Light cabinets, dark island, farmhouse-style sink and geometric patterned backsplash."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/patterned-backsplash-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "Light cabinets, dark island, farmhouse-style sink and geometric patterned backsplash."
        },
        "large": {
          "src": "/work/gallery/kitchens/patterned-backsplash-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "Light cabinets, dark island, farmhouse-style sink and geometric patterned backsplash."
        }
      },
      {
        "id": "gray-island",
        "label": "Gray island and contrast fixtures",
        "caption": "A paneled island with integrated sink and dark hardware.",
        "photo": {
          "src": "/work/gallery/kitchens/gray-island-720.webp",
          "srcSet": "/work/gallery/kitchens/gray-island-720.webp 720w, /work/gallery/kitchens/gray-island-1428.webp 1428w",
          "width": 720,
          "height": 541,
          "alt": "White kitchen cabinetry, gray paneled island, black faucet and hood, pale flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/gray-island-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "White kitchen cabinetry, gray paneled island, black faucet and hood, pale flooring."
        },
        "large": {
          "src": "/work/gallery/kitchens/gray-island-1428.webp",
          "width": 1428,
          "height": 1072,
          "alt": "White kitchen cabinetry, gray paneled island, black faucet and hood, pale flooring."
        }
      }
    ]
  },
  {
    "service": "bathrooms",
    "featuredPhotoId": "freestanding-tub",
    "photos": [
      {
        "id": "freestanding-tub",
        "label": "Freestanding tub and dual vanities",
        "caption": "A freestanding tub, separate vanities and lit mirrors.",
        "photo": {
          "src": "/work/gallery/bathrooms/freestanding-tub-720.webp",
          "srcSet": "/work/gallery/bathrooms/freestanding-tub-720.webp 720w, /work/gallery/bathrooms/freestanding-tub-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A freestanding white bathtub beside two dark vanities with vessel sinks and illuminated mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/freestanding-tub-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A freestanding white bathtub beside two dark vanities with vessel sinks and illuminated mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/freestanding-tub-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A freestanding white bathtub beside two dark vanities with vessel sinks and illuminated mirrors."
        }
      },
      {
        "id": "windowed-shower",
        "label": "Daylit tiled shower",
        "caption": "Large-format veined tile and a window admitting natural light.",
        "photo": {
          "src": "/work/gallery/bathrooms/windowed-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/windowed-shower-720.webp 720w, /work/gallery/bathrooms/windowed-shower-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "White veined shower tile around a window, grab bars and handheld shower fixture."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/windowed-shower-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "White veined shower tile around a window, grab bars and handheld shower fixture."
        },
        "large": {
          "src": "/work/gallery/bathrooms/windowed-shower-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "White veined shower tile around a window, grab bars and handheld shower fixture."
        }
      },
      {
        "id": "mosaic-niche",
        "label": "Mosaic shower niche",
        "caption": "A recessed mosaic niche, corner seat and glass enclosure.",
        "photo": {
          "src": "/work/gallery/bathrooms/mosaic-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/mosaic-niche-720.webp 720w, /work/gallery/bathrooms/mosaic-niche-1440.webp 1440w",
          "width": 720,
          "height": 960,
          "alt": "Glass shower enclosure with white veined tile, blue mosaic niche, grab bar and corner seat."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/mosaic-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Glass shower enclosure with white veined tile, blue mosaic niche, grab bar and corner seat."
        },
        "large": {
          "src": "/work/gallery/bathrooms/mosaic-niche-1440.webp",
          "width": 1440,
          "height": 1920,
          "alt": "Glass shower enclosure with white veined tile, blue mosaic niche, grab bar and corner seat."
        }
      },
      {
        "id": "blue-double-vanity",
        "label": "Blue double vanity",
        "caption": "Two sinks, coordinated cabinetry and individual task lighting.",
        "photo": {
          "src": "/work/gallery/bathrooms/blue-double-vanity-720.webp",
          "srcSet": "/work/gallery/bathrooms/blue-double-vanity-720.webp 720w, /work/gallery/bathrooms/blue-double-vanity-1440.webp 1440w",
          "width": 720,
          "height": 960,
          "alt": "Blue cabinetry with two undermount sinks, matching mirrors and overhead vanity lights."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/blue-double-vanity-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Blue cabinetry with two undermount sinks, matching mirrors and overhead vanity lights."
        },
        "large": {
          "src": "/work/gallery/bathrooms/blue-double-vanity-1440.webp",
          "width": 1440,
          "height": 1920,
          "alt": "Blue cabinetry with two undermount sinks, matching mirrors and overhead vanity lights."
        }
      },
      {
        "id": "vessel-sink",
        "label": "Vessel sink and lighting",
        "caption": "A vessel sink, contrasting hardware and glass-shaded vanity lighting.",
        "photo": {
          "src": "/work/gallery/bathrooms/vessel-sink-720.webp",
          "srcSet": "/work/gallery/bathrooms/vessel-sink-720.webp 720w, /work/gallery/bathrooms/vessel-sink-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A white vessel sink on a dark vanity, black faucet and five glass-shaded lights."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/vessel-sink-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A white vessel sink on a dark vanity, black faucet and five glass-shaded lights."
        },
        "large": {
          "src": "/work/gallery/bathrooms/vessel-sink-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A white vessel sink on a dark vanity, black faucet and five glass-shaded lights."
        }
      }
    ]
  },
  {
    "service": "basements",
    "featuredPhotoId": "daylight-and-stairs",
    "photos": [
      {
        "id": "daylight-and-stairs",
        "label": "Daylight and stairs",
        "caption": "A finished basement with an open floor area and daylit doors.",
        "photo": {
          "src": "/work/gallery/basements/daylight-and-stairs-720.webp",
          "srcSet": "/work/gallery/basements/daylight-and-stairs-720.webp 720w, /work/gallery/basements/daylight-and-stairs-1428.webp 1428w",
          "width": 720,
          "height": 541,
          "alt": "Wood-look flooring, gray walls, trimmed columns, staircase and daylight through glazed doors."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/daylight-and-stairs-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "Wood-look flooring, gray walls, trimmed columns, staircase and daylight through glazed doors."
        },
        "large": {
          "src": "/work/gallery/basements/daylight-and-stairs-1428.webp",
          "width": 1428,
          "height": 1072,
          "alt": "Wood-look flooring, gray walls, trimmed columns, staircase and daylight through glazed doors."
        }
      },
      {
        "id": "open-floor",
        "label": "Open floor area",
        "caption": "An open floor area, recessed lights and a trimmed support column.",
        "photo": {
          "src": "/work/gallery/basements/open-floor-720.webp",
          "srcSet": "/work/gallery/basements/open-floor-720.webp 720w, /work/gallery/basements/open-floor-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A basement with wood-look plank flooring, beige walls, staircase and a white support column."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/open-floor-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A basement with wood-look plank flooring, beige walls, staircase and a white support column."
        },
        "large": {
          "src": "/work/gallery/basements/open-floor-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A basement with wood-look plank flooring, beige walls, staircase and a white support column."
        }
      },
      {
        "id": "color-and-storage",
        "label": "Color and storage",
        "caption": "High windows, built-in storage and a colorful accent scheme.",
        "photo": {
          "src": "/work/gallery/basements/color-and-storage-720.webp",
          "srcSet": "/work/gallery/basements/color-and-storage-720.webp 720w, /work/gallery/basements/color-and-storage-1090.webp 1090w",
          "width": 720,
          "height": 634,
          "alt": "Teal lower-level walls with cabinetry, open shelving, high windows and wood-look floor."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/color-and-storage-thumb.webp",
          "width": 320,
          "height": 282,
          "alt": "Teal lower-level walls with cabinetry, open shelving, high windows and wood-look floor."
        },
        "large": {
          "src": "/work/gallery/basements/color-and-storage-1090.webp",
          "width": 1090,
          "height": 960,
          "alt": "Teal lower-level walls with cabinetry, open shelving, high windows and wood-look floor."
        }
      },
      {
        "id": "columns-and-trim",
        "label": "Columns and trim",
        "caption": "Painted columns, recessed lighting and continuous flooring.",
        "photo": {
          "src": "/work/gallery/basements/columns-and-trim-720.webp",
          "srcSet": "/work/gallery/basements/columns-and-trim-720.webp 720w, /work/gallery/basements/columns-and-trim-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "Gray basement walls, trimmed square columns, white doors, recessed lights and plank flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/columns-and-trim-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "Gray basement walls, trimmed square columns, white doors, recessed lights and plank flooring."
        },
        "large": {
          "src": "/work/gallery/basements/columns-and-trim-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "Gray basement walls, trimmed square columns, white doors, recessed lights and plank flooring."
        }
      }
    ]
  }
];

export function exhibitionCategory(service: string): ExhibitionCategory | undefined {
  return EXHIBITION.find((category) => category.service === service);
}
