/**
 * Anatomy of a Build (Phase 4): the words beside the 3D house on the home page. One beat per
 * chapter, from the drawing to the finished house. The services each beat links to are slugs in
 * SERVICES; every fact comes from John (docs/CONTENT-SOURCES.md). Wording approved by Chris.
 */
export type BeatId = "plan" | "foundation" | "framing" | "envelope" | "systems" | "finishes" | "complete";

export interface Beat {
  readonly id: BeatId;
  readonly number: string;
  readonly title: string;
  /** Stage-button label; the plan has none (it is the drawing before anything is built). */
  readonly chip: string | null;
  readonly text: string;
  /** Useful details of the illustrated stage or John's confirmed services and process. */
  readonly details: readonly { readonly label: string; readonly text: string }[];
  /** Slugs of the services this stage involves (SERVICES). */
  readonly services: readonly string[];
}

export interface AnatomyCopy {
  readonly kicker: string;
  readonly heading: string;
  readonly intro: string;
  readonly caption: "Illustration, not an Osborn project";
}

export const ANATOMY: AnatomyCopy = {
  kicker: "Anatomy of a build",
  heading: "From the ground up.",
  intro:
    "Every Osborn house starts in the dirt and ends with the lights on. Scroll and watch one go up, stage by stage, or jump to any stage.",
  caption: "Illustration, not an Osborn project",
};

export const BEATS: readonly Beat[] = [
  {
    id: "plan",
    number: "00",
    title: "The plan",
    chip: null,
    text: "Before a shovel hits the ground, the plan gives the whole project its direction. Room layouts, the footprint of the house and the location of openings establish how the spaces will fit together.",
    details: [
      { label: "Layout", text: "Consider how the rooms connect, where daylight comes in and how you want to use each space." },
      { label: "Design decisions", text: "Osborn helps you choose materials, fixtures and designs, working with your architect or designer or providing drawings." },
      { label: "Before work begins", text: "Osborn handles the permits and inspections for the job." },
    ],
    services: [],
  },
  {
    id: "foundation",
    number: "01",
    title: "Foundation",
    chip: "Foundation",
    text: "The work below ground sets the footprint for everything above it. In this model, the footings and reinforced concrete foundation establish the base on which the floors and walls will sit.",
    details: [
      { label: "Footings", text: "The broad concrete base distributes the weight of the structure beneath the foundation walls." },
      { label: "Foundation walls", text: "Concrete and reinforcing steel form the perimeter and support the structure above." },
      { label: "New space", text: "A home addition also begins with its foundation and the relationship between the new and existing house." },
    ],
    services: ["new-homes", "additions"],
  },
  {
    id: "framing",
    number: "02",
    title: "Framing",
    chip: "Framing",
    text: "The drawing becomes a three-dimensional space. Timber framing establishes the floors, outlines the rooms, and gives windows, doors and the roof their shape before those surfaces are covered.",
    details: [
      { label: "Floor structure", text: "Joists and subfloor form the platform for the rooms above." },
      { label: "Wall framing", text: "Studs define the exterior and interior walls, including openings for doors and windows." },
      { label: "Roof structure", text: "The pitched timber roof creates the recognizable silhouette of the house." },
    ],
    services: ["new-homes", "additions", "carpentry-and-trim"],
  },
  {
    id: "envelope",
    number: "03",
    title: "Roof and walls",
    chip: "Roof & walls",
    text: "A framed house becomes an enclosed building as its roof, exterior walls, windows and doors take their place. These layers form the boundary between the living space and Pennsylvania weather.",
    details: [
      { label: "Roofing", text: "The roof covering protects the structure beneath from the elements." },
      { label: "Exterior walls", text: "Siding provides the visible exterior finish and helps protect the walls." },
      { label: "Openings and entry", text: "Windows bring in daylight, while doors and the porch establish the entrance to the home." },
    ],
    services: ["roofing", "siding", "windows-and-doors", "decks-and-porches"],
  },
  {
    id: "systems",
    number: "04",
    title: "Systems",
    chip: "Systems",
    text: "The cutaway reveals the work that will be concealed by the finished walls: plumbing for hot and cold water, electrical, and heating and air. These separate trades make the spaces above and below them usable.",
    details: [
      { label: "Plumbing", text: "Water lines supply the fixtures, and drains carry used water away." },
      { label: "Electrical", text: "Wiring connects panels, outlets, switches and lighting throughout the home." },
      { label: "Heating and air", text: "Ductwork carries conditioned air to the rooms it serves." },
    ],
    services: ["plumbing", "electrical", "heating-and-air"],
  },
  {
    id: "finishes",
    number: "05",
    title: "Finishes",
    chip: "Finishes",
    text: "With the structure and essential systems in place, the interior takes on its own character. Drywall, paint, flooring, fixtures and trim turn the rooms into the spaces you will live in every day.",
    details: [
      { label: "Surfaces", text: "Drywall and paint finish the walls; flooring and its preparation complete the surfaces underfoot." },
      { label: "Kitchen and bath", text: "Cabinets, countertops, tile, fixtures and lighting shape how these rooms look and function." },
      { label: "Finish carpentry", text: "Baseboards and door and window casing bring the edges and transitions together." },
    ],
    services: ["kitchens", "bathrooms", "flooring", "drywall-and-painting", "carpentry-and-trim"],
  },
  {
    id: "complete",
    number: "06",
    title: "Complete",
    chip: "Complete",
    text: "The lights come on, the exterior and interior are complete, and all the individual trades come together as one home. Osborn Renovations offers the full range of work from the ground up, with one company to call throughout the project.",
    details: [
      { label: "Walkthrough", text: "Review the finished work together and identify any remaining items." },
      { label: "Punch list", text: "The final punch list records the details that still need attention before sign-off." },
      { label: "Sign-off", text: "The walkthrough, punch list and your sign-off close the job. Your contract states the exact workmanship terms." },
    ],
    services: ["new-homes"],
  },
];

export interface TradeLegendEntry {
  readonly token: "--trade-hot" | "--trade-cold" | "--trade-power" | "--trade-air";
  readonly label: string;
}

/** The colours the 3D house uses for its hidden systems, named beside their swatches. */
export const TRADE_LEGEND: readonly TradeLegendEntry[] = [
  { token: "--trade-hot", label: "Hot water" },
  { token: "--trade-cold", label: "Cold water" },
  { token: "--trade-power", label: "Electrical" },
  { token: "--trade-air", label: "Heating and air" },
];
