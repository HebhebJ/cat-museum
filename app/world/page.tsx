import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { RegionGallery } from "@/components/regions/RegionGallery";
import { WorldOverview } from "@/components/regions/WorldOverview";
import { getAllCats, getWorldRegions } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "World Rooms | Cat Museum",
  description:
    "Explore the Cat Museum by geography with curated regional rooms, contextual notes, and linked cat portraits from around the world.",
  pathname: "/world",
});

const wayfindingNotes = [
  "Begin with the region whose atmosphere feels closest to your taste: winter coats, courtly elegance, sunlit motion, or symbol-rich storytelling.",
  "Each room surfaces only a handful of entries so the page reads like a guided exhibition trail rather than a full inventory export.",
  "Use the linked portrait cards to continue into individual cat routes once a region catches your attention.",
] as const;

export default function WorldPage() {
  const regions = getWorldRegions();
  const totalCats = getAllCats().length;

  return (
    <>
      <Section className="pb-10 pt-8 sm:pt-14">
        <PageShell>
          <WorldOverview regions={regions} totalCats={totalCats} />
        </PageShell>
      </Section>

      <Section className="py-10">
        <PageShell>
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="museum-card p-6 sm:p-8">
              <span className="eyebrow">Curatorial framing</span>
              <h2 className="section-title mt-5">A geography page that behaves like a museum wing.</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">
                The aim here is not exhaustive taxonomy. The regional view groups cats by mood and origin stories, then leaves enough breathing room for visitors to read, compare, and decide where to wander next.
              </p>
            </article>

            <article className="museum-card p-6 sm:p-8">
              <span className="eyebrow">How to read the rooms</span>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {wayfindingNotes.map((note, index) => (
                  <div key={note} className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                      0{index + 1}
                    </p>
                    <p className="mt-3 text-sm leading-7">{note}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </PageShell>
      </Section>

      <Section id="regional-galleries" className="py-10">
        <PageShell>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <span className="eyebrow">Regional galleries</span>
              <h2 className="section-title">Four rooms, each with its own visual logic.</h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--muted-strong)]">
              The collection opens with every populated region in the current dataset, each one paired with contextual copy, cultural notes, and direct links into cat detail routes.
            </p>
          </div>

          <RegionGallery regions={regions} />
        </PageShell>
      </Section>

      <Section className="pt-10">
        <PageShell>
          <div className="museum-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <span className="eyebrow">Continue the walk</span>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--surface-ink)]">
                Leave the atlas and continue through the wider collection.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/exhibits" className="cta-secondary">
                Enter exhibits
              </Link>
              <Link href="/breeds" className="cta-primary">
                Browse all breeds
              </Link>
            </div>
          </div>
        </PageShell>
      </Section>
    </>
  );
}
