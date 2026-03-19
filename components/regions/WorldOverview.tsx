import Link from "next/link";

import type { RegionHighlight } from "@/lib/data";

type WorldOverviewProps = {
  regions: RegionHighlight[];
  totalCats: number;
};

export function WorldOverview({ regions, totalCats }: WorldOverviewProps) {
  return (
    <div className="museum-card overflow-hidden px-6 py-8 sm:px-8 md:px-12 md:py-12">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-6">
          <span className="eyebrow">World rooms</span>
          <div className="space-y-5">
            <h1 className="display-title max-w-4xl text-[color:var(--surface-ink)]">
              Browse the collection by geography, climate, and atmosphere.
            </h1>
            <p className="lede max-w-2xl">
              The world wing arranges the museum into regional rooms so visitors can move through warm light, winter forests, courtly salons, and symbol-rich cultures without losing the curated editorial feel.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="#regional-galleries" className="cta-primary">
              Enter the regional galleries
            </Link>
            <Link href="/breeds" className="cta-secondary">
              Compare all breed portraits
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[1.75rem] border border-[color:var(--line)] bg-[linear-gradient(180deg,#2b221d_0%,#17110d_100%)] p-6 text-[color:#f8efe3]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:#e4c39a]">Collection atlas</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">{regions.length} regions, {totalCats} cat portraits, one guided walk.</h2>
            <p className="mt-4 text-sm leading-7 text-[color:#dbc8b5]">
              Instead of treating region as a filter chip, this page frames each grouping as a room with its own mood, context, and suggested entries.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {regions.slice(0, 3).map((region) => (
              <div key={region.slug} className="rounded-[1.35rem] border border-[color:var(--line)] bg-white/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-strong)]">
                  {region.name}
                </p>
                <p className="mt-2 text-lg font-semibold text-[color:var(--surface-ink)]">
                  {region.featuredCats.length} featured cats
                </p>
                <p className="mt-2 text-sm leading-7">{region.headline}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
