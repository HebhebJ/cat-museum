import type { Metadata } from "next";

import { IntroPage } from "@/components/layout/IntroPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Exhibits | Cat Museum",
  description:
    "Preview the Cat Museum exhibit wing with curatorial framing, onward links, and a polished holding page for future story-led installations.",
  pathname: "/exhibits",
});

export default function ExhibitsPage() {
  return (
    <IntroPage
      eyebrow="Exhibits"
      title="The exhibit wing now acts like a real gallery threshold, not a dead placeholder."
      description="This room frames upcoming story-led installations while still giving visitors a clear next move: return to the entrance hall, continue into the breed catalogue, or cross into the regional galleries."
      primaryHref="/breeds"
      primaryLabel="Browse breed portraits"
      secondaryHref="/world"
      secondaryLabel="Open world rooms"
      tertiaryHref="/"
      tertiaryLabel="Back to entrance hall"
      notes={[
        "Expect this wing to grow into richer narrative exhibits; for now it works as a polished waypoint instead of an empty corridor.",
        "Use breed portraits for structured discovery, or switch to world rooms if you want geography to guide the route.",
      ]}
    />
  );
}
