import type { Route } from "./+types/home";

export function meta(): Route.MetaDescriptors {
  return [
    { title: "Osborn Renovations" },
    // Kept out of search engines until Phase 3 brings approved content (Chris, 2026-12-11).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Home() {
  return (
    <main>
      <h1>Osborn Renovations</h1>
    </main>
  );
}
