import type { TextPageCopy } from "./text-page.ts";

/** Accessibility page: aims and how to report a problem. No conformance claim (no audit has been done). */
export const ACCESSIBILITY: TextPageCopy = {
  title: "Accessibility",
  description: "How the Osborn Renovations website aims to work for everyone, and how to tell us about a problem.",
  updated: { iso: "2026-12-15", display: "15 December 2026" },
  sections: [
    {
      heading: "Our aim",
      body: [
        "We want everyone to be able to use this website. We aim for it to work with a keyboard, with screen readers, with browser zoom and larger text settings, and with reduced-motion settings, and for its text to stay readable against its backgrounds.",
      ],
    },
    {
      heading: "Where we are",
      body: [
        "The website has not been formally audited, so some parts may still be hard to use.",
      ],
    },
  ],
  contact: {
    heading: "Tell us about a problem",
    intro: "If anything on this website is hard to use, tell John Osborn and we will help you and work to fix it: call or text",
  },
};
