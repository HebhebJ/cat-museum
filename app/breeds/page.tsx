import type { Metadata } from "next";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { BreedCollection } from "@/components/collections/BreedCollection";
import { getAllCats } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Breeds | Cat Museum",
  description:
    "Browse the Cat Museum collection by breed, region, and temperament through a curated catalogue of cats from around the world.",
  pathname: "/breeds",
});

export default function BreedsPage() {
  const cats = getAllCats();
  const regions = [...new Set(cats.map((cat) => cat.region))].sort();
  const temperaments = [...new Set(cats.flatMap((cat) => cat.temperament))].sort((left, right) => left.localeCompare(right));

  return (
    <>
      <Section className="pb-8 pt-8 sm:pt-14">
        <PageShell>
          <div className="museum-card px-6 py-10 sm:px-8 md:px-12 md:py-14">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="space-y-5">
                <span className="eyebrow">Breed portraits</span>
                <h1 className="section-title max-w-4xl text-[color:var(--surface-ink)]">
                  A collection wall for cold-climate giants, silk-coated icons, and bright cultural originals.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">
                  This gallery turns the local dataset into a proper browseable catalogue. Scan by geography, search by mood or trait,
                  and follow any card toward its planned portrait route.
                </p>
              </div>

              <div className="grid gap-3 rounded-[1.5rem] border border-[color:var(--line)] bg-[rgba(255,251,245,0.78)] p-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Entries</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--surface-ink)]">{cats.length}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Regions</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--surface-ink)]">{regions.length}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Temperaments</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--surface-ink)]">{temperaments.length}</p>
                </div>
              </div>
            </div>
          </div>
        </PageShell>
      </Section>

      <Section className="pt-0">
        <PageShell>
          <BreedCollection cats={cats} regions={regions} temperaments={temperaments} />
        </PageShell>
      </Section>
    </>
  );
}
