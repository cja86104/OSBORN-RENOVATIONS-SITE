import type { TextPageCopy } from "./text-page.ts";

/**
 * Privacy page. True for the site as built (checked by the build-output test: no forms, no
 * analytics, no cookies, no outside scripts) and Vercel's dashboard (Web Analytics and Speed
 * Insights off, confirmed by Chris 15 December 2026). Update it when the estimate form arrives.
 */
export const PRIVACY: TextPageCopy = {
  title: "Privacy",
  description: "What the Osborn Renovations website collects, who hosts it and who to contact about your information.",
  updated: { iso: "2026-12-15", display: "15 December 2026" },
  sections: [
    {
      heading: "What this website collects",
      body: [
        "This website does not ask you for any personal information. It has no forms, no analytics or tracking, and it does not set cookies.",
      ],
    },
    {
      heading: "Hosting",
      body: [
        "The website is hosted by Vercel. Like any web host, Vercel receives the technical details of each request, such as your IP address and browser type, in order to deliver the page to you.",
      ],
    },
    {
      heading: "When you contact us",
      body: [
        "If you call, text or email us, we use what you tell us to reply to you and to talk about your project.",
      ],
    },
    {
      heading: "Changes to this page",
      body: [
        "We will update this page before the website starts collecting any information, for example through an estimate request form.",
      ],
    },
  ],
  contact: {
    heading: "Questions about your information",
    intro: "Contact John Osborn: call or text",
  },
};
