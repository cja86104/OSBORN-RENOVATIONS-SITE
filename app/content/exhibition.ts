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

/** A collection of photos. Its slug names its page (/work/gallery/<slug>); it may link to one
 * published service, or to none. */
export interface ExhibitionCategory {
  readonly slug: string;
  readonly name: string;
  readonly service: string | null;
  readonly featuredPhotoId: string;
  readonly photos: readonly ExhibitionPhoto[];
}

/** Ordered collections and explicitly chosen lead photos. These are not project case studies. */
export const EXHIBITION: readonly ExhibitionCategory[] = [
  {
    "slug": "kitchens",
    "name": "Kitchens",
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
      },
      {
        "id": "green-island-pendants",
        "label": "Green island and pendants",
        "caption": "A dark green island with quartz top beneath three lantern pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/green-island-pendants-720.webp",
          "srcSet": "/work/gallery/kitchens/green-island-pendants-720.webp 720w, /work/gallery/kitchens/green-island-pendants-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A kitchen with a dark green island, white upper cabinets and lantern pendants."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/green-island-pendants-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A kitchen with a dark green island, white upper cabinets and lantern pendants."
        },
        "large": {
          "src": "/work/gallery/kitchens/green-island-pendants-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A kitchen with a dark green island, white upper cabinets and lantern pendants."
        }
      },
      {
        "id": "green-island-sink",
        "label": "Green island sink",
        "caption": "An undermount sink in a broad quartz island, white uppers behind.",
        "photo": {
          "src": "/work/gallery/kitchens/green-island-sink-720.webp",
          "srcSet": "/work/gallery/kitchens/green-island-sink-720.webp 720w, /work/gallery/kitchens/green-island-sink-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A wide white quartz island with sink in front of a gas range."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/green-island-sink-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A wide white quartz island with sink in front of a gas range."
        },
        "large": {
          "src": "/work/gallery/kitchens/green-island-sink-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A wide white quartz island with sink in front of a gas range."
        }
      },
      {
        "id": "green-island-hearth",
        "label": "Green island and brick hearth",
        "caption": "A green island with drawers and dishwasher, a brick hearth beyond.",
        "photo": {
          "src": "/work/gallery/kitchens/green-island-hearth-720.webp",
          "srcSet": "/work/gallery/kitchens/green-island-hearth-720.webp 720w, /work/gallery/kitchens/green-island-hearth-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A green kitchen island with dishwasher, facing a wood stove in a brick hearth."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/green-island-hearth-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A green kitchen island with dishwasher, facing a wood stove in a brick hearth."
        },
        "large": {
          "src": "/work/gallery/kitchens/green-island-hearth-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A green kitchen island with dishwasher, facing a wood stove in a brick hearth."
        }
      },
      {
        "id": "two-tone-appliance-wall",
        "label": "Two-tone appliance wall",
        "caption": "Wall ovens, a cooktop and a French-door refrigerator in a two-tone kitchen.",
        "photo": {
          "src": "/work/gallery/kitchens/two-tone-appliance-wall-720.webp",
          "srcSet": "/work/gallery/kitchens/two-tone-appliance-wall-720.webp 720w, /work/gallery/kitchens/two-tone-appliance-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A kitchen with white uppers, wood base cabinets and stainless appliances."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/two-tone-appliance-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A kitchen with white uppers, wood base cabinets and stainless appliances."
        },
        "large": {
          "src": "/work/gallery/kitchens/two-tone-appliance-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A kitchen with white uppers, wood base cabinets and stainless appliances."
        }
      },
      {
        "id": "pantry-and-pine-door",
        "label": "Pantry shelves and pine door",
        "caption": "Open pantry shelving, a built-in microwave and a knotty pine door.",
        "photo": {
          "src": "/work/gallery/kitchens/pantry-and-pine-door-720.webp",
          "srcSet": "/work/gallery/kitchens/pantry-and-pine-door-720.webp 720w, /work/gallery/kitchens/pantry-and-pine-door-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "Built-in pantry shelves and a microwave beside a rustic pine door."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/pantry-and-pine-door-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Built-in pantry shelves and a microwave beside a rustic pine door."
        },
        "large": {
          "src": "/work/gallery/kitchens/pantry-and-pine-door-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "Built-in pantry shelves and a microwave beside a rustic pine door."
        }
      },
      {
        "id": "ovens-and-pine-door",
        "label": "Ovens and pine door",
        "caption": "Double wall ovens, an induction cooktop and a pine Z-brace door.",
        "photo": {
          "src": "/work/gallery/kitchens/ovens-and-pine-door-720.webp",
          "srcSet": "/work/gallery/kitchens/ovens-and-pine-door-720.webp 720w, /work/gallery/kitchens/ovens-and-pine-door-1440.webp 1440w",
          "width": 720,
          "height": 595,
          "alt": "Stainless double wall ovens next to a pine plank door."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/ovens-and-pine-door-thumb.webp",
          "width": 320,
          "height": 265,
          "alt": "Stainless double wall ovens next to a pine plank door."
        },
        "large": {
          "src": "/work/gallery/kitchens/ovens-and-pine-door-1440.webp",
          "width": 1440,
          "height": 1190,
          "alt": "Stainless double wall ovens next to a pine plank door."
        }
      },
      {
        "id": "picket-tile-sink-run",
        "label": "Picket tile sink run",
        "caption": "A long quartz counter, undermount sink and picket-shaped backsplash tile.",
        "photo": {
          "src": "/work/gallery/kitchens/picket-tile-sink-run-720.webp",
          "srcSet": "/work/gallery/kitchens/picket-tile-sink-run-720.webp 720w, /work/gallery/kitchens/picket-tile-sink-run-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A sink run of wood cabinets with marble-look quartz and white picket tile."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/picket-tile-sink-run-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A sink run of wood cabinets with marble-look quartz and white picket tile."
        },
        "large": {
          "src": "/work/gallery/kitchens/picket-tile-sink-run-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A sink run of wood cabinets with marble-look quartz and white picket tile."
        }
      },
      {
        "id": "coffee-bar-island",
        "label": "Island and coffee bar",
        "caption": "A wood-base island with stools, a coffee bar wall and pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/coffee-bar-island-720.webp",
          "srcSet": "/work/gallery/kitchens/coffee-bar-island-720.webp 720w, /work/gallery/kitchens/coffee-bar-island-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "An open kitchen with a wood island, two stools and a coffee station."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/coffee-bar-island-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "An open kitchen with a wood island, two stools and a coffee station."
        },
        "large": {
          "src": "/work/gallery/kitchens/coffee-bar-island-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "An open kitchen with a wood island, two stools and a coffee station."
        }
      },
      {
        "id": "two-tone-galley",
        "label": "Two-tone galley",
        "caption": "A long two-tone galley with island seating and a view to the pantry.",
        "photo": {
          "src": "/work/gallery/kitchens/two-tone-galley-720.webp",
          "srcSet": "/work/gallery/kitchens/two-tone-galley-720.webp 720w, /work/gallery/kitchens/two-tone-galley-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A long kitchen with a wood-base island, white uppers and a stainless refrigerator."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/two-tone-galley-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A long kitchen with a wood-base island, white uppers and a stainless refrigerator."
        },
        "large": {
          "src": "/work/gallery/kitchens/two-tone-galley-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A long kitchen with a wood-base island, white uppers and a stainless refrigerator."
        }
      },
      {
        "id": "ovens-to-nook",
        "label": "Ovens toward the breakfast nook",
        "caption": "Stainless wall ovens with the breakfast nook beyond.",
        "photo": {
          "src": "/work/gallery/kitchens/ovens-to-nook-720.webp",
          "srcSet": "/work/gallery/kitchens/ovens-to-nook-720.webp 720w, /work/gallery/kitchens/ovens-to-nook-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "Double wall ovens with a round table in a bright nook beyond."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/ovens-to-nook-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "Double wall ovens with a round table in a bright nook beyond."
        },
        "large": {
          "src": "/work/gallery/kitchens/ovens-to-nook-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "Double wall ovens with a round table in a bright nook beyond."
        }
      },
      {
        "id": "tall-oven-cabinet",
        "label": "Tall oven cabinet",
        "caption": "A tall white oven cabinet beside wood base cabinets.",
        "photo": {
          "src": "/work/gallery/kitchens/tall-oven-cabinet-720.webp",
          "srcSet": "/work/gallery/kitchens/tall-oven-cabinet-720.webp 720w, /work/gallery/kitchens/tall-oven-cabinet-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A tall white cabinet holding two wall ovens."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/tall-oven-cabinet-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A tall white cabinet holding two wall ovens."
        },
        "large": {
          "src": "/work/gallery/kitchens/tall-oven-cabinet-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A tall white cabinet holding two wall ovens."
        }
      },
      {
        "id": "espresso-island",
        "label": "Espresso island",
        "caption": "A dark espresso island with quartz top and turned furniture legs.",
        "photo": {
          "src": "/work/gallery/kitchens/espresso-island-720.webp",
          "srcSet": "/work/gallery/kitchens/espresso-island-720.webp 720w, /work/gallery/kitchens/espresso-island-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A large dark wood island with a gray quartz top and turned legs."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/espresso-island-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A large dark wood island with a gray quartz top and turned legs."
        },
        "large": {
          "src": "/work/gallery/kitchens/espresso-island-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A large dark wood island with a gray quartz top and turned legs."
        }
      },
      {
        "id": "dark-cabinets-farmhouse-sink",
        "label": "Dark cabinetry, before backsplash",
        "caption": "Dark cabinetry around a farmhouse sink, before the backsplash goes on.",
        "photo": {
          "src": "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-720.webp",
          "srcSet": "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-720.webp 720w, /work/gallery/kitchens/dark-cabinets-farmhouse-sink-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A kitchen of dark cabinets and a gray quartz island, walls ready for tile."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A kitchen of dark cabinets and a gray quartz island, walls ready for tile."
        },
        "large": {
          "src": "/work/gallery/kitchens/dark-cabinets-farmhouse-sink-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A kitchen of dark cabinets and a gray quartz island, walls ready for tile."
        }
      },
      {
        "id": "farmhouse-sink-subway",
        "label": "Farmhouse sink and subway tile",
        "caption": "A farmhouse sink under the window with cream subway tile and under-cabinet light.",
        "photo": {
          "src": "/work/gallery/kitchens/farmhouse-sink-subway-720.webp",
          "srcSet": "/work/gallery/kitchens/farmhouse-sink-subway-720.webp 720w, /work/gallery/kitchens/farmhouse-sink-subway-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A white farmhouse sink below a window between dark cabinets."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/farmhouse-sink-subway-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A white farmhouse sink below a window between dark cabinets."
        },
        "large": {
          "src": "/work/gallery/kitchens/farmhouse-sink-subway-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A white farmhouse sink below a window between dark cabinets."
        }
      },
      {
        "id": "espresso-kitchen",
        "label": "Espresso kitchen",
        "caption": "Espresso cabinetry, black appliances and a large island with seating.",
        "photo": {
          "src": "/work/gallery/kitchens/espresso-kitchen-720.webp",
          "srcSet": "/work/gallery/kitchens/espresso-kitchen-720.webp 720w, /work/gallery/kitchens/espresso-kitchen-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A dark-cabinet kitchen with black refrigerator and an island with chairs."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/espresso-kitchen-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A dark-cabinet kitchen with black refrigerator and an island with chairs."
        },
        "large": {
          "src": "/work/gallery/kitchens/espresso-kitchen-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A dark-cabinet kitchen with black refrigerator and an island with chairs."
        }
      },
      {
        "id": "charcoal-island-pendants",
        "label": "Charcoal island and black pendants",
        "caption": "Light gray cabinets, a charcoal island and two black dome pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/charcoal-island-pendants-720.webp",
          "srcSet": "/work/gallery/kitchens/charcoal-island-pendants-720.webp 720w, /work/gallery/kitchens/charcoal-island-pendants-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A gray kitchen with a charcoal island under two black dome lights."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/charcoal-island-pendants-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A gray kitchen with a charcoal island under two black dome lights."
        },
        "large": {
          "src": "/work/gallery/kitchens/charcoal-island-pendants-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A gray kitchen with a charcoal island under two black dome lights."
        }
      },
      {
        "id": "charcoal-island-wide",
        "label": "Charcoal island, wide view",
        "caption": "Subway tile to the ceiling, a chimney hood and a charcoal island.",
        "photo": {
          "src": "/work/gallery/kitchens/charcoal-island-wide-720.webp",
          "srcSet": "/work/gallery/kitchens/charcoal-island-wide-720.webp 720w, /work/gallery/kitchens/charcoal-island-wide-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A wide view of a light gray kitchen with stainless appliances and a dark island."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/charcoal-island-wide-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A wide view of a light gray kitchen with stainless appliances and a dark island."
        },
        "large": {
          "src": "/work/gallery/kitchens/charcoal-island-wide-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A wide view of a light gray kitchen with stainless appliances and a dark island."
        }
      },
      {
        "id": "black-granite-island",
        "label": "Black granite island",
        "caption": "White shaker cabinets around a long black-and-white granite island.",
        "photo": {
          "src": "/work/gallery/kitchens/black-granite-island-720.webp",
          "srcSet": "/work/gallery/kitchens/black-granite-island-720.webp 720w, /work/gallery/kitchens/black-granite-island-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A white kitchen with a long island topped in black and white granite."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/black-granite-island-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A white kitchen with a long island topped in black and white granite."
        },
        "large": {
          "src": "/work/gallery/kitchens/black-granite-island-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A white kitchen with a long island topped in black and white granite."
        }
      },
      {
        "id": "cream-kitchen-island",
        "label": "Cream kitchen and island",
        "caption": "Cream cabinetry, patterned backsplash, farmhouse sink and a seated island.",
        "photo": {
          "src": "/work/gallery/kitchens/cream-kitchen-island-720.webp",
          "srcSet": "/work/gallery/kitchens/cream-kitchen-island-720.webp 720w, /work/gallery/kitchens/cream-kitchen-island-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A cream kitchen with a farmhouse sink and an island with a chair."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/cream-kitchen-island-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A cream kitchen with a farmhouse sink and an island with a chair."
        },
        "large": {
          "src": "/work/gallery/kitchens/cream-kitchen-island-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A cream kitchen with a farmhouse sink and an island with a chair."
        }
      },
      {
        "id": "cream-kitchen-doorway",
        "label": "Cream kitchen through the doorway",
        "caption": "A cream kitchen with linear pendant, wood-look floor and island desk.",
        "photo": {
          "src": "/work/gallery/kitchens/cream-kitchen-doorway-720.webp",
          "srcSet": "/work/gallery/kitchens/cream-kitchen-doorway-720.webp 720w, /work/gallery/kitchens/cream-kitchen-doorway-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A cream kitchen seen through a doorway, with stainless appliances."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/cream-kitchen-doorway-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A cream kitchen seen through a doorway, with stainless appliances."
        },
        "large": {
          "src": "/work/gallery/kitchens/cream-kitchen-doorway-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A cream kitchen seen through a doorway, with stainless appliances."
        }
      },
      {
        "id": "island-open-plan",
        "label": "Island open to the living room",
        "caption": "A small island with a chair, open to the living room.",
        "photo": {
          "src": "/work/gallery/kitchens/island-open-plan-720.webp",
          "srcSet": "/work/gallery/kitchens/island-open-plan-720.webp 720w, /work/gallery/kitchens/island-open-plan-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A kitchen island beside an open living room with a fireplace."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/island-open-plan-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A kitchen island beside an open living room with a fireplace."
        },
        "large": {
          "src": "/work/gallery/kitchens/island-open-plan-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A kitchen island beside an open living room with a fireplace."
        }
      },
      {
        "id": "glass-pantry-and-fridge",
        "label": "Glass pantry and refrigerator",
        "caption": "Glass-front tall cabinets, a French-door refrigerator and a granite island.",
        "photo": {
          "src": "/work/gallery/kitchens/glass-pantry-and-fridge-720.webp",
          "srcSet": "/work/gallery/kitchens/glass-pantry-and-fridge-720.webp 720w, /work/gallery/kitchens/glass-pantry-and-fridge-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "Tall glass-front cabinets beside a stainless refrigerator and granite island."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/glass-pantry-and-fridge-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Tall glass-front cabinets beside a stainless refrigerator and granite island."
        },
        "large": {
          "src": "/work/gallery/kitchens/glass-pantry-and-fridge-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "Tall glass-front cabinets beside a stainless refrigerator and granite island."
        }
      },
      {
        "id": "granite-island-window",
        "label": "Granite island and window sink",
        "caption": "White shaker cabinets, black granite and a sink under twin windows.",
        "photo": {
          "src": "/work/gallery/kitchens/granite-island-window-720.webp",
          "srcSet": "/work/gallery/kitchens/granite-island-window-720.webp 720w, /work/gallery/kitchens/granite-island-window-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A white kitchen with a black granite island and a sink beneath windows."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/granite-island-window-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A white kitchen with a black granite island and a sink beneath windows."
        },
        "large": {
          "src": "/work/gallery/kitchens/granite-island-window-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A white kitchen with a black granite island and a sink beneath windows."
        }
      },
      {
        "id": "refrigerator-nook",
        "label": "Refrigerator nook",
        "caption": "A refrigerator set between tall white cabinets beside the back door.",
        "photo": {
          "src": "/work/gallery/kitchens/refrigerator-nook-720.webp",
          "srcSet": "/work/gallery/kitchens/refrigerator-nook-720.webp 720w, /work/gallery/kitchens/refrigerator-nook-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A stainless refrigerator built in between white cabinets."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/refrigerator-nook-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A stainless refrigerator built in between white cabinets."
        },
        "large": {
          "src": "/work/gallery/kitchens/refrigerator-nook-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A stainless refrigerator built in between white cabinets."
        }
      },
      {
        "id": "corner-range-wall",
        "label": "Corner range wall",
        "caption": "A gas range under a microwave, with marble-look tile and black granite.",
        "photo": {
          "src": "/work/gallery/kitchens/corner-range-wall-720.webp",
          "srcSet": "/work/gallery/kitchens/corner-range-wall-720.webp 720w, /work/gallery/kitchens/corner-range-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "An L-shaped run of white cabinets with black granite and a gas range."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/corner-range-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "An L-shaped run of white cabinets with black granite and a gas range."
        },
        "large": {
          "src": "/work/gallery/kitchens/corner-range-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "An L-shaped run of white cabinets with black granite and a gas range."
        }
      },
      {
        "id": "range-and-backsplash",
        "label": "Range and marble-look backsplash",
        "caption": "Stacked white cabinets over black granite and a marble-look backsplash.",
        "photo": {
          "src": "/work/gallery/kitchens/range-and-backsplash-720.webp",
          "srcSet": "/work/gallery/kitchens/range-and-backsplash-720.webp 720w, /work/gallery/kitchens/range-and-backsplash-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "White cabinets above a stainless gas range and black granite counters."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/range-and-backsplash-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "White cabinets above a stainless gas range and black granite counters."
        },
        "large": {
          "src": "/work/gallery/kitchens/range-and-backsplash-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "White cabinets above a stainless gas range and black granite counters."
        }
      },
      {
        "id": "twin-window-sink",
        "label": "Twin-window sink run",
        "caption": "A black undermount sink beneath twin windows with tall pantry cabinets.",
        "photo": {
          "src": "/work/gallery/kitchens/twin-window-sink-720.webp",
          "srcSet": "/work/gallery/kitchens/twin-window-sink-720.webp 720w, /work/gallery/kitchens/twin-window-sink-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A black sink in black granite below two windows, white cabinets around."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/twin-window-sink-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A black sink in black granite below two windows, white cabinets around."
        },
        "large": {
          "src": "/work/gallery/kitchens/twin-window-sink-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A black sink in black granite below two windows, white cabinets around."
        }
      },
      {
        "id": "island-drawers-oak",
        "label": "Island drawers on oak",
        "caption": "A white island of deep drawers on a natural oak floor.",
        "photo": {
          "src": "/work/gallery/kitchens/island-drawers-oak-720.webp",
          "srcSet": "/work/gallery/kitchens/island-drawers-oak-720.webp 720w, /work/gallery/kitchens/island-drawers-oak-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A white island with drawers and black granite top on light oak flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/island-drawers-oak-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A white island with drawers and black granite top on light oak flooring."
        },
        "large": {
          "src": "/work/gallery/kitchens/island-drawers-oak-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A white island with drawers and black granite top on light oak flooring."
        }
      },
      {
        "id": "island-to-back-door",
        "label": "Island toward the back door",
        "caption": "A view across the granite island toward the refrigerator and back door.",
        "photo": {
          "src": "/work/gallery/kitchens/island-to-back-door-720.webp",
          "srcSet": "/work/gallery/kitchens/island-to-back-door-720.webp 720w, /work/gallery/kitchens/island-to-back-door-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A white kitchen island with granite top looking toward a back door."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/island-to-back-door-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A white kitchen island with granite top looking toward a back door."
        },
        "large": {
          "src": "/work/gallery/kitchens/island-to-back-door-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A white kitchen island with granite top looking toward a back door."
        }
      },
      {
        "id": "green-island-open-kitchen",
        "label": "Green island, open kitchen",
        "caption": "An open kitchen with a green island, white uppers and three pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/green-island-open-kitchen-720.webp",
          "srcSet": "/work/gallery/kitchens/green-island-open-kitchen-720.webp 720w, /work/gallery/kitchens/green-island-open-kitchen-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A green kitchen island in a bright open room with tall windows."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/green-island-open-kitchen-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A green kitchen island in a bright open room with tall windows."
        },
        "large": {
          "src": "/work/gallery/kitchens/green-island-open-kitchen-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A green kitchen island in a bright open room with tall windows."
        }
      },
      {
        "id": "black-white-compact",
        "label": "Black-and-white compact kitchen",
        "caption": "Black cabinets, white appliances and a laminate counter in a compact kitchen.",
        "photo": {
          "src": "/work/gallery/kitchens/black-white-compact-720.webp",
          "srcSet": "/work/gallery/kitchens/black-white-compact-720.webp 720w, /work/gallery/kitchens/black-white-compact-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A small kitchen with black cabinets and white appliances."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/black-white-compact-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A small kitchen with black cabinets and white appliances."
        },
        "large": {
          "src": "/work/gallery/kitchens/black-white-compact-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A small kitchen with black cabinets and white appliances."
        }
      },
      {
        "id": "black-white-galley",
        "label": "Black-and-white galley",
        "caption": "A compact galley with black cabinets, a white range and dishwasher.",
        "photo": {
          "src": "/work/gallery/kitchens/black-white-galley-720.webp",
          "srcSet": "/work/gallery/kitchens/black-white-galley-720.webp 720w, /work/gallery/kitchens/black-white-galley-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A narrow kitchen with black cabinets, white range and wood-look floor."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/black-white-galley-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A narrow kitchen with black cabinets, white range and wood-look floor."
        },
        "large": {
          "src": "/work/gallery/kitchens/black-white-galley-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A narrow kitchen with black cabinets, white range and wood-look floor."
        }
      },
      {
        "id": "kitchen-to-dining",
        "label": "Kitchen to the dining room",
        "caption": "White cabinets, double wall ovens and a long view to the dining room.",
        "photo": {
          "src": "/work/gallery/kitchens/kitchen-to-dining-720.webp",
          "srcSet": "/work/gallery/kitchens/kitchen-to-dining-720.webp 720w, /work/gallery/kitchens/kitchen-to-dining-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A long white kitchen with wall ovens opening to a dining room."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/kitchen-to-dining-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A long white kitchen with wall ovens opening to a dining room."
        },
        "large": {
          "src": "/work/gallery/kitchens/kitchen-to-dining-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A long white kitchen with wall ovens opening to a dining room."
        }
      },
      {
        "id": "pantry-skylight",
        "label": "Tall pantry and skylight",
        "caption": "Floor-to-ceiling pantry cabinets and a skylight over the U-shaped kitchen.",
        "photo": {
          "src": "/work/gallery/kitchens/pantry-skylight-720.webp",
          "srcSet": "/work/gallery/kitchens/pantry-skylight-720.webp 720w, /work/gallery/kitchens/pantry-skylight-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A white kitchen with tall pantry cabinets and a skylight."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/pantry-skylight-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A white kitchen with tall pantry cabinets and a skylight."
        },
        "large": {
          "src": "/work/gallery/kitchens/pantry-skylight-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A white kitchen with tall pantry cabinets and a skylight."
        }
      },
      {
        "id": "u-kitchen-fridge",
        "label": "U-shaped kitchen",
        "caption": "A U-shaped kitchen with stone-look backsplash and French-door refrigerator.",
        "photo": {
          "src": "/work/gallery/kitchens/u-kitchen-fridge-720.webp",
          "srcSet": "/work/gallery/kitchens/u-kitchen-fridge-720.webp 720w, /work/gallery/kitchens/u-kitchen-fridge-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A white U-shaped kitchen with a stainless refrigerator."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/u-kitchen-fridge-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A white U-shaped kitchen with a stainless refrigerator."
        },
        "large": {
          "src": "/work/gallery/kitchens/u-kitchen-fridge-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A white U-shaped kitchen with a stainless refrigerator."
        }
      },
      {
        "id": "kitchen-from-dining",
        "label": "Kitchen from the dining room",
        "caption": "A built-in buffet and the U-shaped kitchen seen from the dining room.",
        "photo": {
          "src": "/work/gallery/kitchens/kitchen-from-dining-720.webp",
          "srcSet": "/work/gallery/kitchens/kitchen-from-dining-720.webp 720w, /work/gallery/kitchens/kitchen-from-dining-1280.webp 1280w",
          "width": 720,
          "height": 533,
          "alt": "A white kitchen and built-in buffet seen from a dining table."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/kitchen-from-dining-thumb.webp",
          "width": 320,
          "height": 237,
          "alt": "A white kitchen and built-in buffet seen from a dining table."
        },
        "large": {
          "src": "/work/gallery/kitchens/kitchen-from-dining-1280.webp",
          "width": 1280,
          "height": 948,
          "alt": "A white kitchen and built-in buffet seen from a dining table."
        }
      },
      {
        "id": "butcher-block-counters",
        "label": "Butcher-block counters",
        "caption": "White cabinets with butcher-block counters, subway tile and open shelves.",
        "photo": {
          "src": "/work/gallery/kitchens/butcher-block-counters-720.webp",
          "srcSet": "/work/gallery/kitchens/butcher-block-counters-720.webp 720w, /work/gallery/kitchens/butcher-block-counters-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A white kitchen with wood butcher-block counters and a half-glass door."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/butcher-block-counters-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A white kitchen with wood butcher-block counters and a half-glass door."
        },
        "large": {
          "src": "/work/gallery/kitchens/butcher-block-counters-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A white kitchen with wood butcher-block counters and a half-glass door."
        }
      },
      {
        "id": "butcher-block-galley",
        "label": "Butcher-block galley",
        "caption": "A narrow galley with butcher block, a white range and a half-glass door.",
        "photo": {
          "src": "/work/gallery/kitchens/butcher-block-galley-720.webp",
          "srcSet": "/work/gallery/kitchens/butcher-block-galley-720.webp 720w, /work/gallery/kitchens/butcher-block-galley-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A narrow white galley kitchen with wood counters and a gas range."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/butcher-block-galley-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A narrow white galley kitchen with wood counters and a gas range."
        },
        "large": {
          "src": "/work/gallery/kitchens/butcher-block-galley-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A narrow white galley kitchen with wood counters and a gas range."
        }
      },
      {
        "id": "shiplap-island-hood",
        "label": "Shiplap island and chimney hood",
        "caption": "A shiplap-paneled island with quartz top, black chimney hood and cage pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/shiplap-island-hood-720.webp",
          "srcSet": "/work/gallery/kitchens/shiplap-island-hood-720.webp 720w, /work/gallery/kitchens/shiplap-island-hood-1428.webp 1428w",
          "width": 720,
          "height": 541,
          "alt": "A kitchen with a gray shiplap island, white cabinets and a black range hood."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/shiplap-island-hood-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A kitchen with a gray shiplap island, white cabinets and a black range hood."
        },
        "large": {
          "src": "/work/gallery/kitchens/shiplap-island-hood-1428.webp",
          "width": 1428,
          "height": 1072,
          "alt": "A kitchen with a gray shiplap island, white cabinets and a black range hood."
        }
      },
      {
        "id": "sage-white-kitchen",
        "label": "Sage and white cabinets",
        "caption": "Sage base cabinets, white uppers and black hardware around a dark wood island top.",
        "photo": {
          "src": "/work/gallery/kitchens/sage-white-kitchen-720.webp",
          "srcSet": "/work/gallery/kitchens/sage-white-kitchen-720.webp 720w, /work/gallery/kitchens/sage-white-kitchen-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A kitchen with sage green lower cabinets, white upper cabinets and a dark wood island top."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/sage-white-kitchen-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A kitchen with sage green lower cabinets, white upper cabinets and a dark wood island top."
        },
        "large": {
          "src": "/work/gallery/kitchens/sage-white-kitchen-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A kitchen with sage green lower cabinets, white upper cabinets and a dark wood island top."
        }
      },
      {
        "id": "dark-wood-island-top",
        "label": "Dark wood island top",
        "caption": "A broad dark wood island top facing the range and white upper cabinets.",
        "photo": {
          "src": "/work/gallery/kitchens/dark-wood-island-top-720.webp",
          "srcSet": "/work/gallery/kitchens/dark-wood-island-top-720.webp 720w, /work/gallery/kitchens/dark-wood-island-top-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A dark wood island top in a kitchen with sage lower and white upper cabinets."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/dark-wood-island-top-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A dark wood island top in a kitchen with sage lower and white upper cabinets."
        },
        "large": {
          "src": "/work/gallery/kitchens/dark-wood-island-top-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A dark wood island top in a kitchen with sage lower and white upper cabinets."
        }
      },
      {
        "id": "light-wood-kitchen-pendants",
        "label": "Light wood kitchen and pendants",
        "caption": "Slab-front wood cabinets, a veined peninsula top and a cluster of open-frame pendants.",
        "photo": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-pendants-720.webp",
          "srcSet": "/work/gallery/kitchens/light-wood-kitchen-pendants-720.webp 720w, /work/gallery/kitchens/light-wood-kitchen-pendants-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A light wood kitchen with white appliances, a veined countertop and hanging pendants."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-pendants-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A light wood kitchen with white appliances, a veined countertop and hanging pendants."
        },
        "large": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-pendants-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A light wood kitchen with white appliances, a veined countertop and hanging pendants."
        }
      },
      {
        "id": "light-wood-kitchen-sink-wall",
        "label": "Light wood sink wall",
        "caption": "Wood cabinets, open shelves and a rose-toned tile backsplash around the sink.",
        "photo": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-sink-wall-720.webp",
          "srcSet": "/work/gallery/kitchens/light-wood-kitchen-sink-wall-720.webp 720w, /work/gallery/kitchens/light-wood-kitchen-sink-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A light wood kitchen with a dark faucet, open shelves and wood-look flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-sink-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A light wood kitchen with a dark faucet, open shelves and wood-look flooring."
        },
        "large": {
          "src": "/work/gallery/kitchens/light-wood-kitchen-sink-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A light wood kitchen with a dark faucet, open shelves and wood-look flooring."
        }
      },
      {
        "id": "light-wood-range-wall",
        "label": "Light wood range wall",
        "caption": "Wood cabinets and rose-toned tile around the range.",
        "photo": {
          "src": "/work/gallery/kitchens/light-wood-range-wall-720.webp",
          "srcSet": "/work/gallery/kitchens/light-wood-range-wall-720.webp 720w, /work/gallery/kitchens/light-wood-range-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A white range and microwave between light wood cabinets with a rose-toned backsplash."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/light-wood-range-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A white range and microwave between light wood cabinets with a rose-toned backsplash."
        },
        "large": {
          "src": "/work/gallery/kitchens/light-wood-range-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A white range and microwave between light wood cabinets with a rose-toned backsplash."
        }
      },
      {
        "id": "wood-kitchen-platform",
        "label": "Wood kitchen and raised platform",
        "caption": "Wood cabinets, a mosaic backsplash and a raised wood platform by the window.",
        "photo": {
          "src": "/work/gallery/kitchens/wood-kitchen-platform-720.webp",
          "srcSet": "/work/gallery/kitchens/wood-kitchen-platform-720.webp 720w, /work/gallery/kitchens/wood-kitchen-platform-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "An open kitchen with wood cabinets, stainless appliances and a raised wood platform."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/wood-kitchen-platform-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "An open kitchen with wood cabinets, stainless appliances and a raised wood platform."
        },
        "large": {
          "src": "/work/gallery/kitchens/wood-kitchen-platform-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "An open kitchen with wood cabinets, stainless appliances and a raised wood platform."
        }
      },
      {
        "id": "open-knee-space-sink",
        "label": "Sink with open knee space",
        "caption": "A granite sink counter with open knee space beneath, beside a raised wood platform.",
        "photo": {
          "src": "/work/gallery/kitchens/open-knee-space-sink-720.webp",
          "srcSet": "/work/gallery/kitchens/open-knee-space-sink-720.webp 720w, /work/gallery/kitchens/open-knee-space-sink-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A kitchen sink counter open underneath, with a dishwasher and mosaic tile backsplash."
        },
        "thumbnail": {
          "src": "/work/gallery/kitchens/open-knee-space-sink-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A kitchen sink counter open underneath, with a dishwasher and mosaic tile backsplash."
        },
        "large": {
          "src": "/work/gallery/kitchens/open-knee-space-sink-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A kitchen sink counter open underneath, with a dishwasher and mosaic tile backsplash."
        }
      }
    ]
  },
  {
    "slug": "bathrooms",
    "name": "Bathrooms",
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
      },
      {
        "id": "shower-membrane",
        "label": "Shower waterproofing",
        "caption": "Orange waterproofing membrane sealed on the shower walls before tile.",
        "photo": {
          "src": "/work/gallery/bathrooms/shower-membrane-720.webp",
          "srcSet": "/work/gallery/bathrooms/shower-membrane-720.webp 720w, /work/gallery/bathrooms/shower-membrane-1296.webp 1296w",
          "width": 720,
          "height": 540,
          "alt": "A shower enclosure lined with orange waterproofing membrane beside a window."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/shower-membrane-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A shower enclosure lined with orange waterproofing membrane beside a window."
        },
        "large": {
          "src": "/work/gallery/bathrooms/shower-membrane-1296.webp",
          "width": 1296,
          "height": 972,
          "alt": "A shower enclosure lined with orange waterproofing membrane beside a window."
        }
      },
      {
        "id": "membrane-and-niche",
        "label": "Waterproofed niche",
        "caption": "Membrane sealed around a recessed niche and the valve openings.",
        "photo": {
          "src": "/work/gallery/bathrooms/membrane-and-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/membrane-and-niche-720.webp 720w, /work/gallery/bathrooms/membrane-and-niche-972.webp 972w",
          "width": 720,
          "height": 960,
          "alt": "Shower walls in orange waterproofing membrane with a recessed niche."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/membrane-and-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Shower walls in orange waterproofing membrane with a recessed niche."
        },
        "large": {
          "src": "/work/gallery/bathrooms/membrane-and-niche-972.webp",
          "width": 972,
          "height": 1296,
          "alt": "Shower walls in orange waterproofing membrane with a recessed niche."
        }
      },
      {
        "id": "marble-look-shower-window",
        "label": "Marble-look shower and window",
        "caption": "Large marble-look wall tile, a window and a hexagon mosaic floor.",
        "photo": {
          "src": "/work/gallery/bathrooms/marble-look-shower-window-720.webp",
          "srcSet": "/work/gallery/bathrooms/marble-look-shower-window-720.webp 720w, /work/gallery/bathrooms/marble-look-shower-window-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A tiled walk-in shower with veined white tile and a window."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/marble-look-shower-window-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A tiled walk-in shower with veined white tile and a window."
        },
        "large": {
          "src": "/work/gallery/bathrooms/marble-look-shower-window-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A tiled walk-in shower with veined white tile and a window."
        }
      },
      {
        "id": "hexagon-floor-niche",
        "label": "Hexagon floor and long niche",
        "caption": "A hexagon mosaic floor, linear niche and marble-look walls.",
        "photo": {
          "src": "/work/gallery/bathrooms/hexagon-floor-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/hexagon-floor-niche-720.webp 720w, /work/gallery/bathrooms/hexagon-floor-niche-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A shower floor of gray hexagon tile below a long recessed niche."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/hexagon-floor-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A shower floor of gray hexagon tile below a long recessed niche."
        },
        "large": {
          "src": "/work/gallery/bathrooms/hexagon-floor-niche-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A shower floor of gray hexagon tile below a long recessed niche."
        }
      },
      {
        "id": "cherry-vanity-lit-mirrors",
        "label": "Cherry vanity and lit mirrors",
        "caption": "Cherry vanities, a linen tower and backlit mirrors.",
        "photo": {
          "src": "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-720.webp",
          "srcSet": "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-720.webp 720w, /work/gallery/bathrooms/cherry-vanity-lit-mirrors-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with dark cherry vanities, a tall linen cabinet and lit mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with dark cherry vanities, a tall linen cabinet and lit mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/cherry-vanity-lit-mirrors-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathroom with dark cherry vanities, a tall linen cabinet and lit mirrors."
        }
      },
      {
        "id": "handheld-shower-niche",
        "label": "Handheld shower and niche",
        "caption": "A slide-bar handheld shower, linear niche and hexagon floor.",
        "photo": {
          "src": "/work/gallery/bathrooms/handheld-shower-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/handheld-shower-niche-720.webp 720w, /work/gallery/bathrooms/handheld-shower-niche-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A marble-look shower with a slide-bar handheld and recessed niche."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/handheld-shower-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A marble-look shower with a slide-bar handheld and recessed niche."
        },
        "large": {
          "src": "/work/gallery/bathrooms/handheld-shower-niche-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A marble-look shower with a slide-bar handheld and recessed niche."
        }
      },
      {
        "id": "gray-vanities-desk",
        "label": "Gray vanities and makeup desk",
        "caption": "Two gray vanities with a makeup desk between, and a freestanding tub.",
        "photo": {
          "src": "/work/gallery/bathrooms/gray-vanities-desk-720.webp",
          "srcSet": "/work/gallery/bathrooms/gray-vanities-desk-720.webp 720w, /work/gallery/bathrooms/gray-vanities-desk-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with twin gray vanities, a seated desk and a freestanding tub."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/gray-vanities-desk-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with twin gray vanities, a seated desk and a freestanding tub."
        },
        "large": {
          "src": "/work/gallery/bathrooms/gray-vanities-desk-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathroom with twin gray vanities, a seated desk and a freestanding tub."
        }
      },
      {
        "id": "tub-and-fireplace",
        "label": "Tub beside a fireplace",
        "caption": "A freestanding tub beside a two-sided fireplace under a skylight.",
        "photo": {
          "src": "/work/gallery/bathrooms/tub-and-fireplace-720.webp",
          "srcSet": "/work/gallery/bathrooms/tub-and-fireplace-720.webp 720w, /work/gallery/bathrooms/tub-and-fireplace-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A freestanding tub next to a see-through fireplace in a large bathroom."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/tub-and-fireplace-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A freestanding tub next to a see-through fireplace in a large bathroom."
        },
        "large": {
          "src": "/work/gallery/bathrooms/tub-and-fireplace-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A freestanding tub next to a see-through fireplace in a large bathroom."
        }
      },
      {
        "id": "frameless-shower",
        "label": "Frameless glass shower",
        "caption": "A frameless glass shower with marble-look tile and a herringbone niche.",
        "photo": {
          "src": "/work/gallery/bathrooms/frameless-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/frameless-shower-720.webp 720w, /work/gallery/bathrooms/frameless-shower-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A glass-enclosed shower with veined tile beside a white door."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/frameless-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A glass-enclosed shower with veined tile beside a white door."
        },
        "large": {
          "src": "/work/gallery/bathrooms/frameless-shower-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A glass-enclosed shower with veined tile beside a white door."
        }
      },
      {
        "id": "blue-niche-walk-in",
        "label": "Walk-in shower with blue niche",
        "caption": "A walk-in shower with corner seat, grab bars and a blue glass niche.",
        "photo": {
          "src": "/work/gallery/bathrooms/blue-niche-walk-in-720.webp",
          "srcSet": "/work/gallery/bathrooms/blue-niche-walk-in-720.webp 720w, /work/gallery/bathrooms/blue-niche-walk-in-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A white tiled walk-in shower with a blue glass mosaic niche."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/blue-niche-walk-in-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A white tiled walk-in shower with a blue glass mosaic niche."
        },
        "large": {
          "src": "/work/gallery/bathrooms/blue-niche-walk-in-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A white tiled walk-in shower with a blue glass mosaic niche."
        }
      },
      {
        "id": "half-wall-black-niche",
        "label": "Half wall and black niche",
        "caption": "Marble-look tile, a tiled half wall and a black mosaic niche.",
        "photo": {
          "src": "/work/gallery/bathrooms/half-wall-black-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/half-wall-black-niche-720.webp 720w, /work/gallery/bathrooms/half-wall-black-niche-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A walk-in shower behind a tiled half wall with a towel bar."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/half-wall-black-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A walk-in shower behind a tiled half wall with a towel bar."
        },
        "large": {
          "src": "/work/gallery/bathrooms/half-wall-black-niche-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A walk-in shower behind a tiled half wall with a towel bar."
        }
      },
      {
        "id": "slide-bar-shower",
        "label": "Slide-bar shower",
        "caption": "A rain head and slide-bar handheld on marble-look tile.",
        "photo": {
          "src": "/work/gallery/bathrooms/slide-bar-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/slide-bar-shower-720.webp 720w, /work/gallery/bathrooms/slide-bar-shower-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A chrome rain shower head and handheld on veined white tile."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/slide-bar-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A chrome rain shower head and handheld on veined white tile."
        },
        "large": {
          "src": "/work/gallery/bathrooms/slide-bar-shower-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A chrome rain shower head and handheld on veined white tile."
        }
      },
      {
        "id": "long-black-niche",
        "label": "Long black niche",
        "caption": "A long black mosaic niche above a grab bar and corner shelf.",
        "photo": {
          "src": "/work/gallery/bathrooms/long-black-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/long-black-niche-720.webp 720w, /work/gallery/bathrooms/long-black-niche-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A black mosaic niche running along a marble-look shower wall."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/long-black-niche-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A black mosaic niche running along a marble-look shower wall."
        },
        "large": {
          "src": "/work/gallery/bathrooms/long-black-niche-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A black mosaic niche running along a marble-look shower wall."
        }
      },
      {
        "id": "half-wall-entry",
        "label": "Half-wall shower entry",
        "caption": "A half-wall entry with towel bar into a marble-look shower.",
        "photo": {
          "src": "/work/gallery/bathrooms/half-wall-entry-720.webp",
          "srcSet": "/work/gallery/bathrooms/half-wall-entry-720.webp 720w, /work/gallery/bathrooms/half-wall-entry-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A tiled shower entry framed by a half wall."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/half-wall-entry-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A tiled shower entry framed by a half wall."
        },
        "large": {
          "src": "/work/gallery/bathrooms/half-wall-entry-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A tiled shower entry framed by a half wall."
        }
      },
      {
        "id": "granite-double-vanity",
        "label": "Granite double vanity",
        "caption": "Gray vanities with speckled granite tops and three lit mirrors.",
        "photo": {
          "src": "/work/gallery/bathrooms/granite-double-vanity-720.webp",
          "srcSet": "/work/gallery/bathrooms/granite-double-vanity-720.webp 720w, /work/gallery/bathrooms/granite-double-vanity-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A double vanity with gray cabinets, granite tops and lit mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/granite-double-vanity-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A double vanity with gray cabinets, granite tops and lit mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/granite-double-vanity-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A double vanity with gray cabinets, granite tops and lit mirrors."
        }
      },
      {
        "id": "compact-powder-room",
        "label": "Compact powder room",
        "caption": "A compact powder room with white vanity, mirror cabinet and vanity light.",
        "photo": {
          "src": "/work/gallery/bathrooms/compact-powder-room-720.webp",
          "srcSet": "/work/gallery/bathrooms/compact-powder-room-720.webp 720w, /work/gallery/bathrooms/compact-powder-room-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A small half bath with a white vanity and mirrored cabinet."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/compact-powder-room-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A small half bath with a white vanity and mirrored cabinet."
        },
        "large": {
          "src": "/work/gallery/bathrooms/compact-powder-room-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A small half bath with a white vanity and mirrored cabinet."
        }
      },
      {
        "id": "wood-vanity-powder",
        "label": "Wood vanity powder room",
        "caption": "A wood vanity with quartz top, matte black faucet and wood-framed mirror.",
        "photo": {
          "src": "/work/gallery/bathrooms/wood-vanity-powder-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A small bathroom with a wood vanity and black fixtures."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/wood-vanity-powder-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A small bathroom with a wood vanity and black fixtures."
        },
        "large": {
          "src": "/work/gallery/bathrooms/wood-vanity-powder-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A small bathroom with a wood vanity and black fixtures."
        }
      },
      {
        "id": "powder-room-black-bars",
        "label": "Powder room, black hardware",
        "caption": "A matte black towel bar and grab bar beside the toilet.",
        "photo": {
          "src": "/work/gallery/bathrooms/powder-room-black-bars-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A toilet beside black towel and grab bars on a pale wall."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/powder-room-black-bars-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A toilet beside black towel and grab bars on a pale wall."
        },
        "large": {
          "src": "/work/gallery/bathrooms/powder-room-black-bars-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A toilet beside black towel and grab bars on a pale wall."
        }
      },
      {
        "id": "pebble-shower-tub",
        "label": "Pebble shower and tub",
        "caption": "A pebble-floored shower beside a freestanding tub under a pendant.",
        "photo": {
          "src": "/work/gallery/bathrooms/pebble-shower-tub-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A bathroom with a pebble-floor shower and a freestanding tub."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/pebble-shower-tub-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A bathroom with a pebble-floor shower and a freestanding tub."
        },
        "large": {
          "src": "/work/gallery/bathrooms/pebble-shower-tub-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A bathroom with a pebble-floor shower and a freestanding tub."
        }
      },
      {
        "id": "tub-between-windows",
        "label": "Tub between windows",
        "caption": "A freestanding tub between two windows, a pebble stripe in the shower.",
        "photo": {
          "src": "/work/gallery/bathrooms/tub-between-windows-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A freestanding tub set between two curtained windows."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/tub-between-windows-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A freestanding tub set between two curtained windows."
        },
        "large": {
          "src": "/work/gallery/bathrooms/tub-between-windows-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A freestanding tub set between two curtained windows."
        }
      },
      {
        "id": "pebble-stripe-shower",
        "label": "Pebble stripe shower",
        "caption": "A tiled shower with a pebble-stone stripe and glass shelves.",
        "photo": {
          "src": "/work/gallery/bathrooms/pebble-stripe-shower-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A beige tiled shower with a vertical pebble stripe and glass shelves."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/pebble-stripe-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A beige tiled shower with a vertical pebble stripe and glass shelves."
        },
        "large": {
          "src": "/work/gallery/bathrooms/pebble-stripe-shower-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A beige tiled shower with a vertical pebble stripe and glass shelves."
        }
      },
      {
        "id": "subway-sliding-glass",
        "label": "Subway tile, sliding glass",
        "caption": "White subway tile, a mosaic band and a sliding glass door.",
        "photo": {
          "src": "/work/gallery/bathrooms/subway-sliding-glass-720.webp",
          "srcSet": "/work/gallery/bathrooms/subway-sliding-glass-720.webp 720w, /work/gallery/bathrooms/subway-sliding-glass-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A white subway tile shower with a blue mosaic band behind sliding glass."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/subway-sliding-glass-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A white subway tile shower with a blue mosaic band behind sliding glass."
        },
        "large": {
          "src": "/work/gallery/bathrooms/subway-sliding-glass-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A white subway tile shower with a blue mosaic band behind sliding glass."
        }
      },
      {
        "id": "gray-tile-glass-shower",
        "label": "Gray tile glass shower",
        "caption": "Gray tile with a glass mosaic band, niche and sliding glass door.",
        "photo": {
          "src": "/work/gallery/bathrooms/gray-tile-glass-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/gray-tile-glass-shower-720.webp 720w, /work/gallery/bathrooms/gray-tile-glass-shower-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A gray tiled shower with a mosaic band and sliding glass doors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/gray-tile-glass-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A gray tiled shower with a mosaic band and sliding glass doors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/gray-tile-glass-shower-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A gray tiled shower with a mosaic band and sliding glass doors."
        }
      },
      {
        "id": "black-frame-shower",
        "label": "Black-frame shower",
        "caption": "A sliding glass shower with black frame beside a toilet on plank flooring.",
        "photo": {
          "src": "/work/gallery/bathrooms/black-frame-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/black-frame-shower-720.webp 720w, /work/gallery/bathrooms/black-frame-shower-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A small bathroom with a black-framed sliding shower door."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/black-frame-shower-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A small bathroom with a black-framed sliding shower door."
        },
        "large": {
          "src": "/work/gallery/bathrooms/black-frame-shower-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A small bathroom with a black-framed sliding shower door."
        }
      },
      {
        "id": "navy-vanity-lit-mirror",
        "label": "Navy vanity and lit mirror",
        "caption": "A navy vanity with quartz top and a backlit mirror.",
        "photo": {
          "src": "/work/gallery/bathrooms/navy-vanity-lit-mirror-720.webp",
          "srcSet": "/work/gallery/bathrooms/navy-vanity-lit-mirror-720.webp 720w, /work/gallery/bathrooms/navy-vanity-lit-mirror-1072.webp 1072w",
          "width": 720,
          "height": 959,
          "alt": "A navy blue vanity with white top under a lit mirror."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/navy-vanity-lit-mirror-thumb.webp",
          "width": 320,
          "height": 426,
          "alt": "A navy blue vanity with white top under a lit mirror."
        },
        "large": {
          "src": "/work/gallery/bathrooms/navy-vanity-lit-mirror-1072.webp",
          "width": 1072,
          "height": 1428,
          "alt": "A navy blue vanity with white top under a lit mirror."
        }
      },
      {
        "id": "tub-shower-dark-vanity",
        "label": "Tub-shower and dark vanity",
        "caption": "A white tub-shower surround, dark vanity with vessel sink and tile floor.",
        "photo": {
          "src": "/work/gallery/bathrooms/tub-shower-dark-vanity-720.webp",
          "srcSet": "/work/gallery/bathrooms/tub-shower-dark-vanity-720.webp 720w, /work/gallery/bathrooms/tub-shower-dark-vanity-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with a tub-shower and a dark vanity with vessel sink."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/tub-shower-dark-vanity-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with a tub-shower and a dark vanity with vessel sink."
        },
        "large": {
          "src": "/work/gallery/bathrooms/tub-shower-dark-vanity-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A bathroom with a tub-shower and a dark vanity with vessel sink."
        }
      },
      {
        "id": "navy-double-vanity",
        "label": "Navy double vanity",
        "caption": "A long navy vanity with two sinks and black-framed mirrors.",
        "photo": {
          "src": "/work/gallery/bathrooms/navy-double-vanity-720.webp",
          "srcSet": "/work/gallery/bathrooms/navy-double-vanity-720.webp 720w, /work/gallery/bathrooms/navy-double-vanity-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A navy double vanity with two black-framed mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/navy-double-vanity-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A navy double vanity with two black-framed mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/navy-double-vanity-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A navy double vanity with two black-framed mirrors."
        }
      },
      {
        "id": "floating-vanity-lit-mirrors",
        "label": "Floating vanity, lit mirrors",
        "caption": "A floating double vanity under two backlit mirrors on stone-look tile.",
        "photo": {
          "src": "/work/gallery/bathrooms/floating-vanity-lit-mirrors-720.webp",
          "srcSet": "/work/gallery/bathrooms/floating-vanity-lit-mirrors-720.webp 720w, /work/gallery/bathrooms/floating-vanity-lit-mirrors-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A floating white double sink under two backlit mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/floating-vanity-lit-mirrors-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A floating white double sink under two backlit mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/floating-vanity-lit-mirrors-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A floating white double sink under two backlit mirrors."
        }
      },
      {
        "id": "blue-stone-look-tub",
        "label": "Blue stone-look bath",
        "caption": "A freestanding tub on blue stone-look tile with a pebble shower floor.",
        "photo": {
          "src": "/work/gallery/bathrooms/blue-stone-look-tub-720.webp",
          "srcSet": "/work/gallery/bathrooms/blue-stone-look-tub-720.webp 720w, /work/gallery/bathrooms/blue-stone-look-tub-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A blue stone-look tiled bathroom with a freestanding tub, toilet and pebble shower floor."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/blue-stone-look-tub-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A blue stone-look tiled bathroom with a freestanding tub, toilet and pebble shower floor."
        },
        "large": {
          "src": "/work/gallery/bathrooms/blue-stone-look-tub-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A blue stone-look tiled bathroom with a freestanding tub, toilet and pebble shower floor."
        }
      },
      {
        "id": "pebble-floor-open-shower",
        "label": "Open shower with pebble floor",
        "caption": "An open shower with a pebble floor, grab bars and two recessed niches.",
        "photo": {
          "src": "/work/gallery/bathrooms/pebble-floor-open-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/pebble-floor-open-shower-720.webp 720w, /work/gallery/bathrooms/pebble-floor-open-shower-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "An open shower with a pebble floor and blue stone-look wall tile."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/pebble-floor-open-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "An open shower with a pebble floor and blue stone-look wall tile."
        },
        "large": {
          "src": "/work/gallery/bathrooms/pebble-floor-open-shower-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "An open shower with a pebble floor and blue stone-look wall tile."
        }
      },
      {
        "id": "navy-bath-tub",
        "label": "Navy bath and freestanding tub",
        "caption": "A freestanding tub under the window, with white tile below navy walls.",
        "photo": {
          "src": "/work/gallery/bathrooms/navy-bath-tub-720.webp",
          "srcSet": "/work/gallery/bathrooms/navy-bath-tub-720.webp 720w, /work/gallery/bathrooms/navy-bath-tub-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A freestanding white tub and a wood stool in a bathroom with navy walls."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/navy-bath-tub-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A freestanding white tub and a wood stool in a bathroom with navy walls."
        },
        "large": {
          "src": "/work/gallery/bathrooms/navy-bath-tub-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A freestanding white tub and a wood stool in a bathroom with navy walls."
        }
      },
      {
        "id": "navy-bath-glass-shower",
        "label": "Navy bath, glass shower",
        "caption": "A glass shower with white tile and a hexagon floor beside the tub.",
        "photo": {
          "src": "/work/gallery/bathrooms/navy-bath-glass-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/navy-bath-glass-shower-720.webp 720w, /work/gallery/bathrooms/navy-bath-glass-shower-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A frameless glass shower with white tile next to a freestanding tub and navy walls."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/navy-bath-glass-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A frameless glass shower with white tile next to a freestanding tub and navy walls."
        },
        "large": {
          "src": "/work/gallery/bathrooms/navy-bath-glass-shower-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A frameless glass shower with white tile next to a freestanding tub and navy walls."
        }
      },
      {
        "id": "glass-shower-to-tub",
        "label": "Glass shower to tub",
        "caption": "White wall tile, a hexagon shower floor and the freestanding tub beyond.",
        "photo": {
          "src": "/work/gallery/bathrooms/glass-shower-to-tub-720.webp",
          "srcSet": "/work/gallery/bathrooms/glass-shower-to-tub-720.webp 720w, /work/gallery/bathrooms/glass-shower-to-tub-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A glass-enclosed white tile shower with a freestanding tub in the background."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/glass-shower-to-tub-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A glass-enclosed white tile shower with a freestanding tub in the background."
        },
        "large": {
          "src": "/work/gallery/bathrooms/glass-shower-to-tub-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A glass-enclosed white tile shower with a freestanding tub in the background."
        }
      },
      {
        "id": "marble-look-gray-niche",
        "label": "Marble-look shower, gray niche",
        "caption": "Marble-look wall tile, a gray tile niche and a slide-bar handheld.",
        "photo": {
          "src": "/work/gallery/bathrooms/marble-look-gray-niche-720.webp",
          "srcSet": "/work/gallery/bathrooms/marble-look-gray-niche-720.webp 720w, /work/gallery/bathrooms/marble-look-gray-niche-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A marble-look tiled shower with a gray subway tile niche and corner shelves."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/marble-look-gray-niche-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A marble-look tiled shower with a gray subway tile niche and corner shelves."
        },
        "large": {
          "src": "/work/gallery/bathrooms/marble-look-gray-niche-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A marble-look tiled shower with a gray subway tile niche and corner shelves."
        }
      },
      {
        "id": "olive-vanity-lit-mirrors",
        "label": "Green-gray vanity and lit mirrors",
        "caption": "A green-gray double vanity with a veined white top and two lit mirrors.",
        "photo": {
          "src": "/work/gallery/bathrooms/olive-vanity-lit-mirrors-720.webp",
          "srcSet": "/work/gallery/bathrooms/olive-vanity-lit-mirrors-720.webp 720w, /work/gallery/bathrooms/olive-vanity-lit-mirrors-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A double vanity with rectangular sinks, brushed fixtures and two lit mirrors."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/olive-vanity-lit-mirrors-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A double vanity with rectangular sinks, brushed fixtures and two lit mirrors."
        },
        "large": {
          "src": "/work/gallery/bathrooms/olive-vanity-lit-mirrors-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A double vanity with rectangular sinks, brushed fixtures and two lit mirrors."
        }
      },
      {
        "id": "olive-vanity-stone-floor",
        "label": "Green-gray vanity and gray floor tile",
        "caption": "Large gray floor tile, a green-gray vanity and the shower entry.",
        "photo": {
          "src": "/work/gallery/bathrooms/olive-vanity-stone-floor-720.webp",
          "srcSet": "/work/gallery/bathrooms/olive-vanity-stone-floor-720.webp 720w, /work/gallery/bathrooms/olive-vanity-stone-floor-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with gray floor tile, a toilet and a green-gray vanity beside a tiled shower."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/olive-vanity-stone-floor-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with gray floor tile, a toilet and a green-gray vanity beside a tiled shower."
        },
        "large": {
          "src": "/work/gallery/bathrooms/olive-vanity-stone-floor-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathroom with gray floor tile, a toilet and a green-gray vanity beside a tiled shower."
        }
      },
      {
        "id": "wide-lit-mirror-vanity",
        "label": "Wide lit mirror",
        "caption": "One wide lit mirror over a double vanity with matte black faucets.",
        "photo": {
          "src": "/work/gallery/bathrooms/wide-lit-mirror-vanity-720.webp",
          "srcSet": "/work/gallery/bathrooms/wide-lit-mirror-vanity-720.webp 720w, /work/gallery/bathrooms/wide-lit-mirror-vanity-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A double vanity with oval sinks and black faucets under a large lit mirror."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/wide-lit-mirror-vanity-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A double vanity with oval sinks and black faucets under a large lit mirror."
        },
        "large": {
          "src": "/work/gallery/bathrooms/wide-lit-mirror-vanity-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A double vanity with oval sinks and black faucets under a large lit mirror."
        }
      },
      {
        "id": "herringbone-tub-wall",
        "label": "Herringbone tub wall",
        "caption": "White herringbone tile around a curved tub and a window.",
        "photo": {
          "src": "/work/gallery/bathrooms/herringbone-tub-wall-720.webp",
          "srcSet": "/work/gallery/bathrooms/herringbone-tub-wall-720.webp 720w, /work/gallery/bathrooms/herringbone-tub-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A curved white bathtub with white herringbone wall tile and a frosted window."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/herringbone-tub-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A curved white bathtub with white herringbone wall tile and a frosted window."
        },
        "large": {
          "src": "/work/gallery/bathrooms/herringbone-tub-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A curved white bathtub with white herringbone wall tile and a frosted window."
        }
      },
      {
        "id": "hexagon-floor-tub",
        "label": "Hexagon floor and tub",
        "caption": "Large gray hexagon floor tile leading to the tub.",
        "photo": {
          "src": "/work/gallery/bathrooms/hexagon-floor-tub-720.webp",
          "srcSet": "/work/gallery/bathrooms/hexagon-floor-tub-720.webp 720w, /work/gallery/bathrooms/hexagon-floor-tub-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with gray hexagon floor tile, a dark vanity and a white tub."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/hexagon-floor-tub-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with gray hexagon floor tile, a dark vanity and a white tub."
        },
        "large": {
          "src": "/work/gallery/bathrooms/hexagon-floor-tub-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathroom with gray hexagon floor tile, a dark vanity and a white tub."
        }
      },
      {
        "id": "hexagon-floor-curtain",
        "label": "Hexagon floor and dark vanity",
        "caption": "A dark vanity with a veined white top and large hexagon floor tile.",
        "photo": {
          "src": "/work/gallery/bathrooms/hexagon-floor-curtain-720.webp",
          "srcSet": "/work/gallery/bathrooms/hexagon-floor-curtain-720.webp 720w, /work/gallery/bathrooms/hexagon-floor-curtain-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathroom with a dark vanity, patterned shower curtain and gray hexagon floor."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/hexagon-floor-curtain-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathroom with a dark vanity, patterned shower curtain and gray hexagon floor."
        },
        "large": {
          "src": "/work/gallery/bathrooms/hexagon-floor-curtain-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathroom with a dark vanity, patterned shower curtain and gray hexagon floor."
        }
      },
      {
        "id": "black-frame-sliding-shower",
        "label": "Black-framed sliding shower",
        "caption": "A sliding glass shower with black hardware, white tile above and a wood-look floor.",
        "photo": {
          "src": "/work/gallery/bathrooms/black-frame-sliding-shower-720.webp",
          "srcSet": "/work/gallery/bathrooms/black-frame-sliding-shower-720.webp 720w, /work/gallery/bathrooms/black-frame-sliding-shower-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A walk-in shower with sliding glass doors, a black handheld shower and grab bar."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/black-frame-sliding-shower-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A walk-in shower with sliding glass doors, a black handheld shower and grab bar."
        },
        "large": {
          "src": "/work/gallery/bathrooms/black-frame-sliding-shower-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A walk-in shower with sliding glass doors, a black handheld shower and grab bar."
        }
      },
      {
        "id": "shower-with-fold-seat",
        "label": "Shower with folding seat",
        "caption": "Sliding glass, a black grab bar and a folding wood seat.",
        "photo": {
          "src": "/work/gallery/bathrooms/shower-with-fold-seat-720.webp",
          "srcSet": "/work/gallery/bathrooms/shower-with-fold-seat-720.webp 720w, /work/gallery/bathrooms/shower-with-fold-seat-1317.webp 1317w",
          "width": 720,
          "height": 787,
          "alt": "A white shower with black-trimmed sliding glass doors and a folding wood seat."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/shower-with-fold-seat-thumb.webp",
          "width": 320,
          "height": 350,
          "alt": "A white shower with black-trimmed sliding glass doors and a folding wood seat."
        },
        "large": {
          "src": "/work/gallery/bathrooms/shower-with-fold-seat-1317.webp",
          "width": 1317,
          "height": 1440,
          "alt": "A white shower with black-trimmed sliding glass doors and a folding wood seat."
        }
      },
      {
        "id": "teal-linen-cabinet",
        "label": "Teal linen cabinet",
        "caption": "A tall teal linen cabinet with black pulls beside the window.",
        "photo": {
          "src": "/work/gallery/bathrooms/teal-linen-cabinet-720.webp",
          "srcSet": "/work/gallery/bathrooms/teal-linen-cabinet-720.webp 720w, /work/gallery/bathrooms/teal-linen-cabinet-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A tall teal built-in cabinet next to a window with black towel bars."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/teal-linen-cabinet-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A tall teal built-in cabinet next to a window with black towel bars."
        },
        "large": {
          "src": "/work/gallery/bathrooms/teal-linen-cabinet-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A tall teal built-in cabinet next to a window with black towel bars."
        }
      },
      {
        "id": "glass-tub-mosaic-stripe",
        "label": "Glass tub enclosure",
        "caption": "A glass-enclosed tub on a tiled deck, with mosaic running down the wall and deck.",
        "photo": {
          "src": "/work/gallery/bathrooms/glass-tub-mosaic-stripe-720.webp",
          "srcSet": "/work/gallery/bathrooms/glass-tub-mosaic-stripe-720.webp 720w, /work/gallery/bathrooms/glass-tub-mosaic-stripe-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bathtub with a glass enclosure, white tile and a vertical mosaic stripe."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/glass-tub-mosaic-stripe-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bathtub with a glass enclosure, white tile and a vertical mosaic stripe."
        },
        "large": {
          "src": "/work/gallery/bathrooms/glass-tub-mosaic-stripe-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bathtub with a glass enclosure, white tile and a vertical mosaic stripe."
        }
      },
      {
        "id": "mosaic-stripe-niches",
        "label": "Mosaic stripe and niches",
        "caption": "A vertical mosaic stripe with built-in niches over the tub.",
        "photo": {
          "src": "/work/gallery/bathrooms/mosaic-stripe-niches-720.webp",
          "srcSet": "/work/gallery/bathrooms/mosaic-stripe-niches-720.webp 720w, /work/gallery/bathrooms/mosaic-stripe-niches-1403.webp 1403w",
          "width": 720,
          "height": 739,
          "alt": "White tiled tub walls with a vertical mosaic stripe holding recessed niches."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/mosaic-stripe-niches-thumb.webp",
          "width": 320,
          "height": 329,
          "alt": "White tiled tub walls with a vertical mosaic stripe holding recessed niches."
        },
        "large": {
          "src": "/work/gallery/bathrooms/mosaic-stripe-niches-1403.webp",
          "width": 1403,
          "height": 1440,
          "alt": "White tiled tub walls with a vertical mosaic stripe holding recessed niches."
        }
      },
      {
        "id": "stone-look-walk-in",
        "label": "Stone-look walk-in shower",
        "caption": "A stone-look walk-in shower with a mosaic floor, rain head and handheld.",
        "photo": {
          "src": "/work/gallery/bathrooms/stone-look-walk-in-720.webp",
          "srcSet": "/work/gallery/bathrooms/stone-look-walk-in-720.webp 720w, /work/gallery/bathrooms/stone-look-walk-in-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A walk-in shower with tan stone-look tile, a mosaic floor and dark fixtures."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/stone-look-walk-in-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A walk-in shower with tan stone-look tile, a mosaic floor and dark fixtures."
        },
        "large": {
          "src": "/work/gallery/bathrooms/stone-look-walk-in-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A walk-in shower with tan stone-look tile, a mosaic floor and dark fixtures."
        }
      },
      {
        "id": "tiled-tub-deck",
        "label": "Tiled tub deck",
        "caption": "A soaking tub in a tiled deck with a wood-paneled front, under the windows.",
        "photo": {
          "src": "/work/gallery/bathrooms/tiled-tub-deck-720.webp",
          "srcSet": "/work/gallery/bathrooms/tiled-tub-deck-720.webp 720w, /work/gallery/bathrooms/tiled-tub-deck-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A drop-in tub with a stone-look tile deck below a row of windows."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/tiled-tub-deck-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A drop-in tub with a stone-look tile deck below a row of windows."
        },
        "large": {
          "src": "/work/gallery/bathrooms/tiled-tub-deck-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A drop-in tub with a stone-look tile deck below a row of windows."
        }
      },
      {
        "id": "sliding-shower-before-paint",
        "label": "Sliding glass shower, before paint",
        "caption": "The tile and sliding glass in place, with the ceiling and trim still to be finished.",
        "photo": {
          "src": "/work/gallery/bathrooms/sliding-shower-before-paint-720.webp",
          "srcSet": "/work/gallery/bathrooms/sliding-shower-before-paint-720.webp 720w, /work/gallery/bathrooms/sliding-shower-before-paint-1440.webp 1440w",
          "width": 720,
          "height": 540,
          "alt": "A marble-look shower with a mosaic band, in a bathroom still taped for painting."
        },
        "thumbnail": {
          "src": "/work/gallery/bathrooms/sliding-shower-before-paint-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A marble-look shower with a mosaic band, in a bathroom still taped for painting."
        },
        "large": {
          "src": "/work/gallery/bathrooms/sliding-shower-before-paint-1440.webp",
          "width": 1440,
          "height": 1080,
          "alt": "A marble-look shower with a mosaic band, in a bathroom still taped for painting."
        }
      }
    ]
  },
  {
    "slug": "basements",
    "name": "Basements",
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
      },
      {
        "id": "pink-room-barn-door",
        "label": "Pink room and barn door",
        "caption": "A pink finished room with recessed lights and a sliding plank barn door.",
        "photo": {
          "src": "/work/gallery/basements/pink-room-barn-door-720.webp",
          "srcSet": "/work/gallery/basements/pink-room-barn-door-720.webp 720w, /work/gallery/basements/pink-room-barn-door-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A pink basement room with a sliding wood barn door."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/pink-room-barn-door-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A pink basement room with a sliding wood barn door."
        },
        "large": {
          "src": "/work/gallery/basements/pink-room-barn-door-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A pink basement room with a sliding wood barn door."
        }
      },
      {
        "id": "pink-columns-doors",
        "label": "Columns and doors",
        "caption": "Trimmed columns, six-panel doors and a barn door in a finished basement.",
        "photo": {
          "src": "/work/gallery/basements/pink-columns-doors-720.webp",
          "srcSet": "/work/gallery/basements/pink-columns-doors-720.webp 720w, /work/gallery/basements/pink-columns-doors-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A pink finished basement with white doors and wrapped columns."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/pink-columns-doors-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A pink finished basement with white doors and wrapped columns."
        },
        "large": {
          "src": "/work/gallery/basements/pink-columns-doors-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A pink finished basement with white doors and wrapped columns."
        }
      },
      {
        "id": "pink-open-basement",
        "label": "Open pink basement",
        "caption": "An open finished basement with drop ceiling, recessed lights and a trimmed column.",
        "photo": {
          "src": "/work/gallery/basements/pink-open-basement-720.webp",
          "srcSet": "/work/gallery/basements/pink-open-basement-720.webp 720w, /work/gallery/basements/pink-open-basement-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A finished basement with pink walls and wood-look plank flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/pink-open-basement-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A finished basement with pink walls and wood-look plank flooring."
        },
        "large": {
          "src": "/work/gallery/basements/pink-open-basement-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A finished basement with pink walls and wood-look plank flooring."
        }
      },
      {
        "id": "closet-door-hall",
        "label": "Hall of closet doors",
        "caption": "A row of white closet doors along a finished basement hall.",
        "photo": {
          "src": "/work/gallery/basements/closet-door-hall-720.webp",
          "srcSet": "/work/gallery/basements/closet-door-hall-720.webp 720w, /work/gallery/basements/closet-door-hall-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A basement hallway lined with white closet doors."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/closet-door-hall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A basement hallway lined with white closet doors."
        },
        "large": {
          "src": "/work/gallery/basements/closet-door-hall-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A basement hallway lined with white closet doors."
        }
      },
      {
        "id": "pink-room-plank-floor",
        "label": "Pink room and plank floor",
        "caption": "Fresh walls, recessed lights and wood-look plank flooring.",
        "photo": {
          "src": "/work/gallery/basements/pink-room-plank-floor-720.webp",
          "srcSet": "/work/gallery/basements/pink-room-plank-floor-720.webp 720w, /work/gallery/basements/pink-room-plank-floor-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "An empty pink basement room with plank flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/pink-room-plank-floor-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "An empty pink basement room with plank flooring."
        },
        "large": {
          "src": "/work/gallery/basements/pink-room-plank-floor-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "An empty pink basement room with plank flooring."
        }
      },
      {
        "id": "pink-column-door",
        "label": "Column and door",
        "caption": "A wrapped support column beside a six-panel door.",
        "photo": {
          "src": "/work/gallery/basements/pink-column-door-720.webp",
          "srcSet": "/work/gallery/basements/pink-column-door-720.webp 720w, /work/gallery/basements/pink-column-door-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A white wrapped column near a white door in a pink basement."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/pink-column-door-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A white wrapped column near a white door in a pink basement."
        },
        "large": {
          "src": "/work/gallery/basements/pink-column-door-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A white wrapped column near a white door in a pink basement."
        }
      },
      {
        "id": "geometric-mural",
        "label": "Geometric mural",
        "caption": "A painted geometric mural in teal, coral and pink around an arched opening.",
        "photo": {
          "src": "/work/gallery/basements/geometric-mural-720.webp",
          "srcSet": "/work/gallery/basements/geometric-mural-720.webp 720w, /work/gallery/basements/geometric-mural-960.webp 960w",
          "width": 720,
          "height": 960,
          "alt": "A basement wall painted in teal, coral and pink shapes around an arch."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/geometric-mural-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A basement wall painted in teal, coral and pink shapes around an arch."
        },
        "large": {
          "src": "/work/gallery/basements/geometric-mural-960.webp",
          "width": 960,
          "height": 1280,
          "alt": "A basement wall painted in teal, coral and pink shapes around an arch."
        }
      },
      {
        "id": "teal-walls-mural",
        "label": "Teal walls and mural",
        "caption": "Teal walls continuing from the geometric mural, on wood-look flooring.",
        "photo": {
          "src": "/work/gallery/basements/teal-walls-mural-720.webp",
          "srcSet": "/work/gallery/basements/teal-walls-mural-720.webp 720w, /work/gallery/basements/teal-walls-mural-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A teal basement wall beside a painted geometric mural."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/teal-walls-mural-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A teal basement wall beside a painted geometric mural."
        },
        "large": {
          "src": "/work/gallery/basements/teal-walls-mural-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A teal basement wall beside a painted geometric mural."
        }
      },
      {
        "id": "double-barn-doors",
        "label": "Double barn doors",
        "caption": "Stained double barn doors opening onto the teal room.",
        "photo": {
          "src": "/work/gallery/basements/double-barn-doors-720.webp",
          "srcSet": "/work/gallery/basements/double-barn-doors-720.webp 720w, /work/gallery/basements/double-barn-doors-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "Two stained wood barn doors on a black rail opening onto a teal room."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/double-barn-doors-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "Two stained wood barn doors on a black rail opening onto a teal room."
        },
        "large": {
          "src": "/work/gallery/basements/double-barn-doors-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "Two stained wood barn doors on a black rail opening onto a teal room."
        }
      },
      {
        "id": "teal-double-closet",
        "label": "Teal room and double closet",
        "caption": "A teal room with double closet doors and plank flooring.",
        "photo": {
          "src": "/work/gallery/basements/teal-double-closet-720.webp",
          "srcSet": "/work/gallery/basements/teal-double-closet-720.webp 720w, /work/gallery/basements/teal-double-closet-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A teal basement room with white double closet doors."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/teal-double-closet-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A teal basement room with white double closet doors."
        },
        "large": {
          "src": "/work/gallery/basements/teal-double-closet-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A teal basement room with white double closet doors."
        }
      },
      {
        "id": "plank-wall-hearth",
        "label": "Plank wall and brick hearth",
        "caption": "A wood plank accent wall beside a brick fireplace.",
        "photo": {
          "src": "/work/gallery/basements/plank-wall-hearth-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A basement with a wood plank wall and a brick fireplace."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/plank-wall-hearth-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A basement with a wood plank wall and a brick fireplace."
        },
        "large": {
          "src": "/work/gallery/basements/plank-wall-hearth-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A basement with a wood plank wall and a brick fireplace."
        }
      },
      {
        "id": "soffit-room",
        "label": "Small finished room",
        "caption": "A small finished room with soffit, recessed light and plank flooring.",
        "photo": {
          "src": "/work/gallery/basements/soffit-room-480.webp",
          "width": 480,
          "height": 640,
          "alt": "An empty small basement room with a soffit and wood-look floor."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/soffit-room-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "An empty small basement room with a soffit and wood-look floor."
        },
        "large": {
          "src": "/work/gallery/basements/soffit-room-480.webp",
          "width": 480,
          "height": 640,
          "alt": "An empty small basement room with a soffit and wood-look floor."
        }
      },
      {
        "id": "plank-wall-barn-door",
        "label": "Plank wall and barn door",
        "caption": "Pine doors, a barn door, plank accent wall and brick fireplace.",
        "photo": {
          "src": "/work/gallery/basements/plank-wall-barn-door-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A finished basement with pine doors, a barn door and a plank wall."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/plank-wall-barn-door-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A finished basement with pine doors, a barn door and a plank wall."
        },
        "large": {
          "src": "/work/gallery/basements/plank-wall-barn-door-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A finished basement with pine doors, a barn door and a plank wall."
        }
      },
      {
        "id": "plank-wall-window",
        "label": "Plank wall and window",
        "caption": "A long wood plank wall with an egress window and stepped soffit.",
        "photo": {
          "src": "/work/gallery/basements/plank-wall-window-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A wood plank accent wall with a small window in a finished basement."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/plank-wall-window-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A wood plank accent wall with a small window in a finished basement."
        },
        "large": {
          "src": "/work/gallery/basements/plank-wall-window-640.webp",
          "width": 640,
          "height": 480,
          "alt": "A wood plank accent wall with a small window in a finished basement."
        }
      },
      {
        "id": "barn-door-hall",
        "label": "Barn door and hall",
        "caption": "A sliding pine barn door and hallway beside the basement stairs.",
        "photo": {
          "src": "/work/gallery/basements/barn-door-hall-720.webp",
          "srcSet": "/work/gallery/basements/barn-door-hall-720.webp 720w, /work/gallery/basements/barn-door-hall-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A hallway with a sliding pine door next to the basement stairs."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/barn-door-hall-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A hallway with a sliding pine door next to the basement stairs."
        },
        "large": {
          "src": "/work/gallery/basements/barn-door-hall-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A hallway with a sliding pine door next to the basement stairs."
        }
      },
      {
        "id": "wood-stair",
        "label": "Basement stair",
        "caption": "Stained wood stair treads and handrail leading down.",
        "photo": {
          "src": "/work/gallery/basements/wood-stair-480.webp",
          "width": 480,
          "height": 640,
          "alt": "Stained wood stairs with a handrail descending to a basement."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/wood-stair-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Stained wood stairs with a handrail descending to a basement."
        },
        "large": {
          "src": "/work/gallery/basements/wood-stair-480.webp",
          "width": 480,
          "height": 640,
          "alt": "Stained wood stairs with a handrail descending to a basement."
        }
      },
      {
        "id": "taupe-room-stairs",
        "label": "Taupe room and stairs",
        "caption": "Taupe walls, a six-panel door and the staircase with white balusters.",
        "photo": {
          "src": "/work/gallery/basements/taupe-room-stairs-720.webp",
          "srcSet": "/work/gallery/basements/taupe-room-stairs-720.webp 720w, /work/gallery/basements/taupe-room-stairs-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A taupe basement room with a white door and a staircase."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/taupe-room-stairs-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A taupe basement room with a white door and a staircase."
        },
        "large": {
          "src": "/work/gallery/basements/taupe-room-stairs-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A taupe basement room with a white door and a staircase."
        }
      },
      {
        "id": "taupe-high-windows",
        "label": "Taupe room and high windows",
        "caption": "Plank flooring and two high windows in a taupe finished basement.",
        "photo": {
          "src": "/work/gallery/basements/taupe-high-windows-720.webp",
          "srcSet": "/work/gallery/basements/taupe-high-windows-720.webp 720w, /work/gallery/basements/taupe-high-windows-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "An empty taupe basement room with two small high windows."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/taupe-high-windows-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "An empty taupe basement room with two small high windows."
        },
        "large": {
          "src": "/work/gallery/basements/taupe-high-windows-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "An empty taupe basement room with two small high windows."
        }
      },
      {
        "id": "open-basement-plank",
        "label": "Open basement, plank floor",
        "caption": "A long open basement with wood-look plank floor and a slim support column.",
        "photo": {
          "src": "/work/gallery/basements/open-basement-plank-720.webp",
          "srcSet": "/work/gallery/basements/open-basement-plank-720.webp 720w, /work/gallery/basements/open-basement-plank-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "A long finished basement with wood-look flooring and double doors."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/open-basement-plank-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A long finished basement with wood-look flooring and double doors."
        },
        "large": {
          "src": "/work/gallery/basements/open-basement-plank-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "A long finished basement with wood-look flooring and double doors."
        }
      },
      {
        "id": "walkout-french-doors",
        "label": "Walkout with French doors",
        "caption": "Daylight through French doors across a gray walkout basement.",
        "photo": {
          "src": "/work/gallery/basements/walkout-french-doors-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A gray finished basement with columns and French doors to the yard."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/walkout-french-doors-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A gray finished basement with columns and French doors to the yard."
        },
        "large": {
          "src": "/work/gallery/basements/walkout-french-doors-480.webp",
          "width": 480,
          "height": 640,
          "alt": "A gray finished basement with columns and French doors to the yard."
        }
      },
      {
        "id": "walkout-closets-stairs",
        "label": "Walkout closets and stairs",
        "caption": "Double closet doors, wrapped columns and an open stair.",
        "photo": {
          "src": "/work/gallery/basements/walkout-closets-stairs-720.webp",
          "srcSet": "/work/gallery/basements/walkout-closets-stairs-720.webp 720w, /work/gallery/basements/walkout-closets-stairs-1428.webp 1428w",
          "width": 720,
          "height": 541,
          "alt": "A gray finished basement with white closet doors and a staircase."
        },
        "thumbnail": {
          "src": "/work/gallery/basements/walkout-closets-stairs-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "A gray finished basement with white closet doors and a staircase."
        },
        "large": {
          "src": "/work/gallery/basements/walkout-closets-stairs-1428.webp",
          "width": 1428,
          "height": 1072,
          "alt": "A gray finished basement with white closet doors and a staircase."
        }
      }
    ]
  },
  {
    "slug": "other-work",
    "name": "Other work",
    "service": null,
    "featuredPhotoId": "living-area",
    "photos": [
      {
        "id": "living-area",
        "label": "Living area",
        "caption": "A bright living area with wood-look floor, ceiling fan and tall windows.",
        "photo": {
          "src": "/work/gallery/other-work/living-area-720.webp",
          "srcSet": "/work/gallery/other-work/living-area-720.webp 720w, /work/gallery/other-work/living-area-1280.webp 1280w",
          "width": 720,
          "height": 540,
          "alt": "An empty living room with wood-look flooring, two windows and a ceiling fan."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/living-area-thumb.webp",
          "width": 320,
          "height": 240,
          "alt": "An empty living room with wood-look flooring, two windows and a ceiling fan."
        },
        "large": {
          "src": "/work/gallery/other-work/living-area-1280.webp",
          "width": 1280,
          "height": 960,
          "alt": "An empty living room with wood-look flooring, two windows and a ceiling fan."
        }
      },
      {
        "id": "stone-look-fireplace-mantel",
        "label": "Fireplace wall and mantel",
        "caption": "Dark stone-look panels, a linear fireplace and a rough wood mantel between blue doors.",
        "photo": {
          "src": "/work/gallery/other-work/stone-look-fireplace-mantel-720.webp",
          "srcSet": "/work/gallery/other-work/stone-look-fireplace-mantel-720.webp 720w, /work/gallery/other-work/stone-look-fireplace-mantel-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A dark stone-look fireplace wall with a wood mantel and two blue doors."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/stone-look-fireplace-mantel-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A dark stone-look fireplace wall with a wood mantel and two blue doors."
        },
        "large": {
          "src": "/work/gallery/other-work/stone-look-fireplace-mantel-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A dark stone-look fireplace wall with a wood mantel and two blue doors."
        }
      },
      {
        "id": "stone-look-fireplace-wall",
        "label": "Fireplace wall and blue doors",
        "caption": "A linear fireplace set in dark stone-look panels, beside a raised wood platform.",
        "photo": {
          "src": "/work/gallery/other-work/stone-look-fireplace-wall-720.webp",
          "srcSet": "/work/gallery/other-work/stone-look-fireplace-wall-720.webp 720w, /work/gallery/other-work/stone-look-fireplace-wall-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A linear fireplace in a dark stone-look wall between two blue doors."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/stone-look-fireplace-wall-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A linear fireplace in a dark stone-look wall between two blue doors."
        },
        "large": {
          "src": "/work/gallery/other-work/stone-look-fireplace-wall-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A linear fireplace in a dark stone-look wall between two blue doors."
        }
      },
      {
        "id": "platform-floating-shelves",
        "label": "Raised platform and floating shelves",
        "caption": "A raised wood platform with paneled front below wraparound floating shelves.",
        "photo": {
          "src": "/work/gallery/other-work/platform-floating-shelves-720.webp",
          "srcSet": "/work/gallery/other-work/platform-floating-shelves-720.webp 720w, /work/gallery/other-work/platform-floating-shelves-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A raised wood platform in a corner with two long wood shelves above."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/platform-floating-shelves-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A raised wood platform in a corner with two long wood shelves above."
        },
        "large": {
          "src": "/work/gallery/other-work/platform-floating-shelves-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A raised wood platform in a corner with two long wood shelves above."
        }
      },
      {
        "id": "sliding-glass-room-divider",
        "label": "Sliding glass room divider",
        "caption": "Black-framed sliding glass under a wood header divides two rooms.",
        "photo": {
          "src": "/work/gallery/other-work/sliding-glass-room-divider-720.webp",
          "srcSet": "/work/gallery/other-work/sliding-glass-room-divider-720.webp 720w, /work/gallery/other-work/sliding-glass-room-divider-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "Black-framed sliding glass panels between two rooms with wood-look flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/sliding-glass-room-divider-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "Black-framed sliding glass panels between two rooms with wood-look flooring."
        },
        "large": {
          "src": "/work/gallery/other-work/sliding-glass-room-divider-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "Black-framed sliding glass panels between two rooms with wood-look flooring."
        }
      },
      {
        "id": "bedroom-sink-cabinet",
        "label": "Bedroom with sink cabinet",
        "caption": "A wood sink cabinet with a dark stone top against a navy wall.",
        "photo": {
          "src": "/work/gallery/other-work/bedroom-sink-cabinet-720.webp",
          "srcSet": "/work/gallery/other-work/bedroom-sink-cabinet-720.webp 720w, /work/gallery/other-work/bedroom-sink-cabinet-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A bedroom with a navy wall, a wood sink cabinet and wood-look flooring."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/bedroom-sink-cabinet-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A bedroom with a navy wall, a wood sink cabinet and wood-look flooring."
        },
        "large": {
          "src": "/work/gallery/other-work/bedroom-sink-cabinet-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A bedroom with a navy wall, a wood sink cabinet and wood-look flooring."
        }
      },
      {
        "id": "wood-trimmed-doorway",
        "label": "Wood-trimmed doorway",
        "caption": "A wood-trimmed doorway opening onto a bright hall with plank flooring.",
        "photo": {
          "src": "/work/gallery/other-work/wood-trimmed-doorway-720.webp",
          "srcSet": "/work/gallery/other-work/wood-trimmed-doorway-720.webp 720w, /work/gallery/other-work/wood-trimmed-doorway-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A doorway with wood trim looking down a light gray hallway."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/wood-trimmed-doorway-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A doorway with wood trim looking down a light gray hallway."
        },
        "large": {
          "src": "/work/gallery/other-work/wood-trimmed-doorway-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A doorway with wood trim looking down a light gray hallway."
        }
      },
      {
        "id": "hall-plank-floor",
        "label": "Hall and plank floor",
        "caption": "Wood-look plank flooring running the length of a gray hall.",
        "photo": {
          "src": "/work/gallery/other-work/hall-plank-floor-720.webp",
          "srcSet": "/work/gallery/other-work/hall-plank-floor-720.webp 720w, /work/gallery/other-work/hall-plank-floor-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A gray hallway with wood-look plank flooring leading to a wood-trimmed doorway."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/hall-plank-floor-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A gray hallway with wood-look plank flooring leading to a wood-trimmed doorway."
        },
        "large": {
          "src": "/work/gallery/other-work/hall-plank-floor-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A gray hallway with wood-look plank flooring leading to a wood-trimmed doorway."
        }
      },
      {
        "id": "utility-room-wash-station",
        "label": "Utility room wash station",
        "caption": "A tiled wash station with a low shower base and steel sink beside the laundry.",
        "photo": {
          "src": "/work/gallery/other-work/utility-room-wash-station-720.webp",
          "srcSet": "/work/gallery/other-work/utility-room-wash-station-720.webp 720w, /work/gallery/other-work/utility-room-wash-station-1080.webp 1080w",
          "width": 720,
          "height": 960,
          "alt": "A utility room with a tiled wash area, steel sink, washer and dryer."
        },
        "thumbnail": {
          "src": "/work/gallery/other-work/utility-room-wash-station-thumb.webp",
          "width": 320,
          "height": 427,
          "alt": "A utility room with a tiled wash area, steel sink, washer and dryer."
        },
        "large": {
          "src": "/work/gallery/other-work/utility-room-wash-station-1080.webp",
          "width": 1080,
          "height": 1440,
          "alt": "A utility room with a tiled wash area, steel sink, washer and dryer."
        }
      }
    ]
  }
];

export function exhibitionCategory(slug: string): ExhibitionCategory | undefined {
  return EXHIBITION.find((category) => category.slug === slug);
}
