import Link from "next/link";

import type { CatEntry } from "@/lib/data";
import { resolveCatImageUrl } from "@/lib/data";

type CatDetailPageProps = {
  cat: CatEntry;
  relatedCats: CatEntry[];
};

type FactItem = {
  label: string;
  value: string;
};

function DetailFacts({ facts }: { facts: FactItem[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-[1.5rem] border border-[color:var(--line)] bg-white/70 p-5">
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">{fact.label}</dt>
          <dd className="mt-3 text-base leading-7 text-[color:var(--surface-ink)]">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StorySection({ title, content, children }: { title: string; content?: string; children?: React.ReactNode }) {
  if (!content && !children) {
    return null;
  }

  return (
    <section className="museum-card p-6 sm:p-8" aria-labelledby={`${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`}>
      <h2
        id={`${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`}
        className="text-2xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]"
      >
        {title}
      </h2>
      {content ? <p className="mt-4 max-w-3xl text-base leading-8 text-[color:var(--muted-strong)]">{content}</p> : null}
      {children ? <div className="mt-5">{children}</div> : null}
    </section>
  );
}

export function CatDetailPage({ cat, relatedCats }: CatDetailPageProps) {
  const facts: FactItem[] = [
    { label: "Region", value: cat.region },
    { label: "Origin", value: cat.countryOrOrigin },
    { label: "Lifespan", value: cat.lifespan },
    { label: "Weight range", value: cat.weightRange },
    { label: "Coat", value: cat.coat },
    { label: "Exhibition label", value: cat.exhibitionLabel },
  ];

  return (
    <div className="space-y-8">
      <section className="museum-card overflow-hidden" aria-labelledby="cat-detail-heading">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b border-[color:var(--line)] px-6 py-10 sm:px-8 md:px-10 lg:border-b-0 lg:border-r lg:py-12"
            style={{
              background:
                "radial-gradient(circle at top left, rgba(240,220,195,0.74), transparent 34%), linear-gradient(150deg, rgba(31,24,20,0.98), rgba(92,63,43,0.94))",
            }}
          >
            <div className="flex h-full flex-col justify-between gap-8 text-[color:#f6eee4]">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[color:#ead0b0]">
                <span className="rounded-full border border-white/20 px-3 py-1">{cat.region}</span>
                <span className="rounded-full border border-white/20 px-3 py-1">{cat.eraOrTheme}</span>
              </div>

              <div className="space-y-5">
                <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:#f1d8b8]">
                  {cat.exhibitionLabel}
                </span>
                <h1 id="cat-detail-heading" className="max-w-3xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
                  {cat.name}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[color:#efe4d6]">{cat.summary}</p>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-black/20">
                <img
                  src={resolveCatImageUrl(cat.heroImage, cat.slug)}
                  alt={`${cat.name} portrait`}
                  className="h-64 w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:#e7cba7]">Temperament</p>
                  <p className="mt-3 text-sm leading-7 text-[color:#f5ecdf]">{cat.temperament.join(", ")}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:#e7cba7]">Collection note</p>
                  <p className="mt-3 text-sm leading-7 text-[color:#f5ecdf]">
                    Filed under {cat.eraOrTheme.toLowerCase()} with archive references to {cat.galleryImages.length} supporting image
                    {cat.galleryImages.length === 1 ? "" : "s"}.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 px-6 py-10 sm:px-8 md:px-10 lg:py-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-strong)]">Quick facts</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted-strong)]">
                A museum-style wall label for visitors who want the essential facts before moving into the longer story.
              </p>
            </div>

            <DetailFacts facts={facts} />

            <nav aria-label="Cat detail navigation" className="flex flex-wrap gap-3 border-t border-[color:var(--line)] pt-6">
              <Link href="/breeds" className="cta-secondary">
                Back to collection
              </Link>
              <Link href="/world" className="cta-primary">
                Explore by region
              </Link>
            </nav>
          </div>
        </div>
      </section>

      <StorySection title="Distinctive traits">
        <ul className="flex flex-wrap gap-3" aria-label={`${cat.name} traits`}>
          {cat.traits.map((trait) => (
            <li
              key={trait}
              className="rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-4 py-2 text-sm font-medium uppercase tracking-[0.12em] text-[color:var(--accent-strong)]"
            >
              {trait}
            </li>
          ))}
        </ul>
      </StorySection>

      <StorySection title="Highlight facts">
        <ul className="grid gap-4 md:grid-cols-3" aria-label={`${cat.name} highlight facts`}>
          {cat.highlightFacts.map((fact) => (
            <li key={fact} className="rounded-[1.5rem] border border-[color:var(--line)] bg-[rgba(255,251,245,0.86)] p-5 text-sm leading-7 text-[color:var(--muted-strong)]">
              {fact}
            </li>
          ))}
        </ul>
      </StorySection>

      <StorySection title="History" content={cat.history} />

      <StorySection title="Personality" content={cat.personality} />

      <StorySection title="Care notes">
        <ul className="space-y-3" aria-label={`${cat.name} care notes`}>
          {cat.careNotes?.map((note) => (
            <li key={note} className="rounded-[1.25rem] border border-[color:var(--line)] bg-white/75 px-5 py-4 text-sm leading-7 text-[color:var(--muted-strong)]">
              {note}
            </li>
          ))}
        </ul>
      </StorySection>

      <section className="museum-card p-6 sm:p-8" aria-labelledby="related-cats-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Continue the route</span>
            <h2 id="related-cats-heading" className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]">
              Related portraits and nearby rooms
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[color:var(--muted-strong)]">
            Follow the curatorial thread through neighbouring breeds, or step back into the larger collection for a broader scan.
          </p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {relatedCats.map((relatedCat) => (
            <article key={relatedCat.slug} className="rounded-[1.5rem] border border-[color:var(--line)] bg-white/75 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-strong)]">{relatedCat.region}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]">{relatedCat.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted-strong)]">{relatedCat.summary}</p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[color:var(--line)] pt-4">
                <span className="text-sm text-[color:var(--muted-strong)]">{relatedCat.countryOrOrigin}</span>
                <Link href={`/cats/${relatedCat.slug}`} className="text-sm font-semibold text-[color:var(--accent-strong)] transition hover:opacity-80">
                  View portrait →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
