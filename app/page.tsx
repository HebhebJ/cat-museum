import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { getAllCats, getFeaturedCats, getWorldRegions, resolveCatImageUrl } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cat Museum | Grand entrance",
  description:
    "Enter a digital cat museum with featured breed portraits, regional galleries, and curated paths into the wider collection.",
  pathname: "/",
});

const curatorNotes = [
  "Every card now comes from a reusable local collection, not homepage-only copy.",
  "The entrance hall points visitors toward breeds, exhibits, and regional rooms without feeling like a catalogue dump.",
  "The visual rhythm stays soft and editorial: dense information, but arranged like rooms instead of dashboards.",
] as const;

export default function Home() {
  const featuredCats = getFeaturedCats(3);
  const allCats = getAllCats();
  const worldRegions = getWorldRegions().slice(0, 3);
  const galleryCats = getFeaturedCats(5).slice(2, 5);

  return (
    <>
      <Section className="pb-10 pt-8 sm:pt-14">
        <PageShell>
          <div className="museum-card overflow-hidden px-6 py-8 sm:px-8 md:px-12 md:py-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-6">
                <span className="eyebrow">Grand entrance</span>
                <div className="space-y-5">
                  <h1 className="display-title max-w-4xl text-[color:var(--surface-ink)]">
                    Cats from many geographies, curated like a museum collection.
                  </h1>
                  <p className="lede max-w-2xl">
                    Step into an editorial cat museum where forest giants, silk-coated icons, and culture-rich lineages are staged as exhibits rather than dumped into a pet directory.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href="/breeds" className="cta-primary">
                    Browse breed portraits
                  </Link>
                  <Link href="/world" className="cta-secondary">
                    Explore world rooms
                  </Link>
                </div>
                <div className="grid gap-4 border-t border-[color:var(--line)] pt-6 sm:grid-cols-3">
                  {curatorNotes.map((note, index) => (
                    <p key={note} className="text-sm leading-7 text-[color:var(--muted-strong)]">
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                        0{index + 1}
                      </span>
                      {note}
                    </p>
                  ))}
                </div>
              </div>

              <div className="museum-card grid gap-4 p-5 sm:p-6">
                <div className="rounded-[1.5rem] border border-[color:var(--line)] bg-[radial-gradient(circle_at_top,#f0dcc3,transparent_60%),linear-gradient(180deg,#2b221d_0%,#17110d_100%)] p-6 text-[color:#f8efe3]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:#e4c39a]">Current installation</p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">{allCats.length} curated cat entries, one calm entrance hall.</h2>
                  <p className="mt-4 text-sm leading-7 text-[color:#dbc8b5]">
                    Begin with featured portraits, drift into regional groupings, and use the collection routes to keep moving deeper without losing the museum tone.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {featuredCats.map((cat) => (
                    <div key={cat.slug} className="rounded-[1.35rem] border border-[color:var(--line)] bg-white/70 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">{cat.region}</p>
                      <p className="mt-2 text-lg font-semibold text-[color:var(--surface-ink)]">{cat.name}</p>
                      <p className="mt-2 text-sm leading-7">{cat.eraOrTheme}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PageShell>
      </Section>

      <Section id="featured-trail" className="py-10">
        <PageShell>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <span className="eyebrow">Featured portraits</span>
              <h2 className="section-title">Three cats to start the walk.</h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--muted-strong)]">
              These lead pieces introduce the collection through climate, silhouette, and cultural identity while linking outward to the core discovery routes.
            </p>
          </div>
          <div className="museum-grid md:grid-cols-3">
            {featuredCats.map((cat) => (
              <article key={cat.slug} className="museum-card flex h-full flex-col overflow-hidden">
                <div
                  className="h-48 border-b border-[color:var(--line)] bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(21,15,11,0.15), rgba(21,15,11,0.55)), url(${resolveCatImageUrl(cat.heroImage, cat.slug)})`,
                  }}
                  role="img"
                  aria-label={`${cat.name} portrait`}
                />
                <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                  {cat.exhibitionLabel} · {cat.countryOrOrigin}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">{cat.name}</h3>
                <p className="mt-4 flex-1 text-sm leading-7">{cat.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.traits.slice(0, 3).map((trait) => (
                    <span
                      key={trait}
                      className="rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-[color:var(--accent-strong)]"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/breeds" className="inline-flex w-fit text-sm font-semibold text-[color:var(--accent-strong)]">
                    Open breed wing →
                  </Link>
                  <Link href="/exhibits" className="inline-flex w-fit text-sm font-semibold text-[color:var(--accent-strong)]">
                    Enter exhibits →
                  </Link>
                </div>
                </div>
              </article>
            ))}
          </div>
        </PageShell>
      </Section>

      <Section id="world-rooms" className="py-10">
        <PageShell>
          <div className="museum-card p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div className="space-y-4">
                <span className="eyebrow">World rooms</span>
                <h2 className="section-title">Regional groupings that read like curated rooms, not raw filters.</h2>
                <p className="text-base leading-8 text-[color:var(--muted-strong)]">
                  Each region combines atmosphere with linked cats, making geography feel like a narrative device rather than a spreadsheet column.
                </p>
                <Link href="/world" className="cta-secondary w-fit">
                  Open the world wing
                </Link>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {worldRegions.map((region, index) => (
                  <article
                    key={region.slug}
                    className="min-h-72 rounded-[1.75rem] border border-[color:var(--line)] p-5 text-[color:#f7efe3]"
                    style={{
                      background:
                        index === 0
                          ? "linear-gradient(180deg, rgba(31,24,21,0.72), rgba(31,24,21,0.94)), radial-gradient(circle at top, rgba(240,220,195,0.28), transparent 48%)"
                          : index === 1
                            ? "linear-gradient(180deg, rgba(82,48,30,0.7), rgba(39,25,18,0.94)), radial-gradient(circle at top, rgba(228,179,124,0.22), transparent 50%)"
                            : "linear-gradient(180deg, rgba(49,57,68,0.74), rgba(21,24,29,0.94)), radial-gradient(circle at top, rgba(180,199,228,0.2), transparent 50%)",
                    }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:#ebd2b1]">{region.name}</p>
                    <h3 className="mt-10 text-2xl font-semibold tracking-[-0.04em]">{region.headline}</h3>
                    <p className="mt-4 text-sm leading-7 text-[color:#ecdfd2]">{region.description}</p>
                    <ul className="mt-5 space-y-2 text-sm text-[color:#f3e8db]">
                      {region.featuredCats.slice(0, 2).map((cat) => (
                        <li key={cat.slug}>• {cat.name}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </PageShell>
      </Section>

      <Section id="gallery-strip" className="py-10">
        <PageShell>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="museum-card p-6 sm:p-8">
              <span className="eyebrow">Gallery strip</span>
              <h2 className="section-title mt-5">Three atmospheric study cards drawn from the featured collection.</h2>
              <p className="mt-5 text-base leading-8 text-[color:var(--muted-strong)]">
                The homepage still keeps its museum mood, but now every visual cue is attached to reusable cat content that can feed later list and detail pages.
              </p>
              <div className="mt-8 grid gap-4">
                {galleryCats.map((cat) => (
                  <div key={cat.slug} className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--surface-ink)]">{cat.name}</p>
                        <p className="mt-1 text-sm leading-7">{cat.eraOrTheme}</p>
                      </div>
                      <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs uppercase tracking-[0.12em] text-[color:var(--accent-strong)]">
                        {cat.region}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
            <article className="museum-card p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">Next rooms</span>
                  <h2 className="section-title mt-5">Use the shell to branch outward.</h2>
                </div>
                <Link href="/visit" className="cta-primary">
                  Plan a visit
                </Link>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Link href="/about" className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5 transition hover:bg-white">
                  <h3 className="text-xl font-semibold">About the museum</h3>
                  <p className="mt-3 text-sm leading-7">Read the curatorial premise and why the collection is arranged like a calm digital exhibition.</p>
                </Link>
                <Link href="/visit" className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5 transition hover:bg-white">
                  <h3 className="text-xl font-semibold">Visitor information</h3>
                  <p className="mt-3 text-sm leading-7">A playful route for hours, etiquette, and how to continue wandering through the collection.</p>
                </Link>
              </div>
            </article>
          </div>
        </PageShell>
      </Section>
    </>
  );
}
