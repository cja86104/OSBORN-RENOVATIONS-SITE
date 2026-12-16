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
    text: "Before a shovel hits the ground, the whole house is drawn. This is where it's going.",
    services: [],
  },
  {
    id: "foundation",
    number: "01",
    title: "Foundation",
    chip: "Foundation",
    text: "Footings, poured concrete walls and the steel inside them. Everything that comes after sits on this.",
    services: ["new-homes", "additions"],
  },
  {
    id: "framing",
    number: "02",
    title: "Framing",
    chip: "Framing",
    text: "Floor systems, walls and the roof structure go up. The house takes its shape in timber.",
    services: ["new-homes", "additions", "carpentry-and-trim"],
  },
  {
    id: "envelope",
    number: "03",
    title: "Roof and walls",
    chip: "Roof & walls",
    text: "Roofing, siding, windows and doors close the house in against Pennsylvania weather.",
    services: ["roofing", "siding", "windows-and-doors", "decks-and-porches"],
  },
  {
    id: "systems",
    number: "04",
    title: "Systems",
    chip: "Systems",
    text: "The part you never see once the walls close: plumbing for hot and cold water, electrical, and heating and air.",
    services: ["plumbing", "electrical", "heating-and-air"],
  },
  {
    id: "finishes",
    number: "05",
    title: "Finishes",
    chip: "Finishes",
    text: "Drywall and paint, hardwood floors, the kitchen, the bath and the trim. The house becomes a home.",
    services: ["kitchens", "bathrooms", "flooring", "drywall-and-painting", "carpentry-and-trim"],
  },
  {
    id: "complete",
    number: "06",
    title: "Complete",
    chip: "Complete",
    text: "From the ground to the finished house, with one company to call the whole way. The lights come on.",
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
