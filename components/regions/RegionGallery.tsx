import Link from "next/link";

import type { RegionHighlight } from "@/lib/data";
import { resolveCatImageUrl } from "@/lib/data";

const regionPalettes = [
  {
    panel: "linear-gradient(180deg, rgba(35, 26, 20, 0.88), rgba(19, 14, 11, 0.98)), radial-gradient(circle at top, rgba(224, 181, 116, 0.22), transparent 52%)",
    accent: "#ecd0a7",
    note: "rgba(243, 227, 208, 0.86)",
  },
  {
    panel: "linear-gradient(180deg, rgba(89, 53, 33, 0.88), rgba(35, 22, 15, 0.98)), radial-gradient(circle at top, rgba(255, 209, 153, 0.18), transparent 56%)",
    accent: "#f1d7b4",
    note: "rgba(250, 237, 221, 0.86)",
  },
  {
    panel: "linear-gradient(180deg, rgba(40, 49, 61, 0.88), rgba(18, 22, 29, 0.98)), radial-gradient(circle at top, rgba(176, 201, 231, 0.18), transparent 58%)",
    accent: "#dae8f5",
    note: "rgba(234, 241, 247, 0.86)",
  },
  {
    panel: "linear-gradient(180deg, rgba(66, 38, 47, 0.9), rgba(27, 18, 21, 0.98)), radial-gradient(circle at top, rgba(225, 171, 181, 0.16), transparent 55%)",
    accent: "#f0cbd2",
    note: "rgba(243, 226, 231, 0.86)",
  },
] as const;

type RegionGalleryProps = {
  regions: RegionHighlight[];
};

export function RegionGallery({ regions }: RegionGalleryProps) {
  return (
    <div className="space-y-6">
      {regions.map((region, index) => {
        const palette = regionPalettes[index % regionPalettes.length];

        return (
          <article
            key={region.slug}
            className="overflow-hidden rounded-[2rem] border border-[color:var(--line)] shadow-[var(--shadow)]"
            aria-labelledby={`${region.slug}-title`}
            style={{ background: palette.panel, color: "#fbf5ec" }}
          >
            <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: palette.accent }}
                >
                  {region.name}
                </p>
                <h2 id={`${region.slug}-title`} className="mt-6 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                  {region.headline}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-8 sm:text-base" style={{ color: palette.note }}>
                  {region.description}
                </p>

                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: palette.accent }}>
                    Curator notes
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-7" style={{ color: palette.note }}>
                    {region.culturalNotes.map((note) => (
                      <li key={note} className="flex gap-3">
                        <span aria-hidden="true">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: palette.accent }}>
                      Featured in this room
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-7" style={{ color: palette.note }}>
                      A short trail of linked cat portraits chosen to preserve the museum tone while still letting visitors move deeper into the collection.
                    </p>
                  </div>
                  <span
                    className="inline-flex w-fit rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.14em]"
                    style={{ color: palette.accent }}
                  >
                    {region.featuredCats.length} linked entries
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {region.featuredCats.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/cats/${cat.slug}`}
                      className="group rounded-[1.6rem] border border-white/10 bg-white/6 p-5 transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:bg-white/10"
                    >
                      <div
                        className="mb-4 h-28 w-full overflow-hidden rounded-xl border border-white/10 bg-cover bg-center"
                        style={{
                          backgroundImage: `linear-gradient(180deg, rgba(20,16,12,0.15), rgba(20,16,12,0.55)), url(${resolveCatImageUrl(cat.heroImage, cat.slug)})`,
                        }}
                        role="img"
                        aria-label={`${cat.name} portrait`}
                      />
                      <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: palette.accent }}>
                        {cat.countryOrOrigin}
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">{cat.name}</h3>
                      <p className="mt-4 text-sm leading-7" style={{ color: palette.note }}>
                        {cat.summary}
                      </p>
                      <span
                        className="mt-6 inline-flex text-sm font-semibold transition group-hover:translate-x-0.5"
                        style={{ color: palette.accent }}
                      >
                        View cat portrait →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
