"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { CatEntry, WorldRegion } from "@/lib/data";
import { resolveCatImageUrl } from "@/lib/data";

type BreedCollectionProps = {
  cats: CatEntry[];
  regions: WorldRegion[];
  temperaments: string[];
};

const ALL_REGIONS = "All regions";
const ALL_TEMPERAMENTS = "All temperaments";

export function BreedCollection({ cats, regions, temperaments }: BreedCollectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>(ALL_REGIONS);
  const [selectedTemperament, setSelectedTemperament] = useState<string>(ALL_TEMPERAMENTS);

  const filteredCats = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return cats.filter((cat) => {
      const matchesRegion = selectedRegion === ALL_REGIONS || cat.region === selectedRegion;
      const matchesTemperament =
        selectedTemperament === ALL_TEMPERAMENTS || cat.temperament.includes(selectedTemperament);
      const matchesSearch =
        normalizedQuery.length === 0 ||
        [cat.name, cat.countryOrOrigin, cat.summary, ...cat.traits, ...cat.temperament]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesRegion && matchesTemperament && matchesSearch;
    });
  }, [cats, searchQuery, selectedRegion, selectedTemperament]);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedRegion !== ALL_REGIONS || selectedTemperament !== ALL_TEMPERAMENTS;

  function resetFilters() {
    setSearchQuery("");
    setSelectedRegion(ALL_REGIONS);
    setSelectedTemperament(ALL_TEMPERAMENTS);
  }

  return (
    <div className="space-y-8">
      <section className="museum-card p-6 sm:p-8" aria-labelledby="breed-filters-heading">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <span className="eyebrow">Collection filters</span>
            <h2 id="breed-filters-heading" className="text-2xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]">
              Narrow the catalogue by region, temperament, or a quick search.
            </h2>
          </div>
          <div className="rounded-full border border-[color:var(--line)] bg-white/70 px-4 py-2 text-sm text-[color:var(--muted-strong)]">
            {filteredCats.length} {filteredCats.length === 1 ? "breed" : "breeds"} on view
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--surface-ink)]">
            Search the collection
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by breed, origin, or trait"
              className="min-h-12 rounded-2xl border border-[color:var(--line-strong)] bg-white px-4 text-base text-[color:var(--foreground)] placeholder:text-[color:var(--muted)]"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--surface-ink)]">
            Region
            <select
              value={selectedRegion}
              onChange={(event) => setSelectedRegion(event.target.value)}
              className="min-h-12 rounded-2xl border border-[color:var(--line-strong)] bg-white px-4 text-base text-[color:var(--foreground)]"
            >
              <option value={ALL_REGIONS}>{ALL_REGIONS}</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[color:var(--surface-ink)]">
            Temperament
            <select
              value={selectedTemperament}
              onChange={(event) => setSelectedTemperament(event.target.value)}
              className="min-h-12 rounded-2xl border border-[color:var(--line-strong)] bg-white px-4 text-base text-[color:var(--foreground)]"
            >
              <option value={ALL_TEMPERAMENTS}>{ALL_TEMPERAMENTS}</option>
              {temperaments.map((temperament) => (
                <option key={temperament} value={temperament}>
                  {temperament}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted-strong)]">
          <span>Current view:</span>
          <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-3 py-1 font-medium text-[color:var(--accent-strong)]">
            {selectedRegion}
          </span>
          <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-3 py-1 font-medium text-[color:var(--accent-strong)]">
            {selectedTemperament}
          </span>
          <span className="rounded-full border border-[color:var(--line)] bg-white/70 px-3 py-1 font-medium">
            Search: {searchQuery.trim().length > 0 ? searchQuery : "Any"}
          </span>
          {hasActiveFilters ? (
            <button type="button" onClick={resetFilters} className="cta-secondary min-h-0 px-4 py-2 text-sm">
              Reset filters
            </button>
          ) : null}
        </div>
      </section>

      {filteredCats.length > 0 ? (
        <section aria-label="Breed collection results" className="museum-grid md:grid-cols-2 xl:grid-cols-3">
          {filteredCats.map((cat) => (
            <article key={cat.slug} className="museum-card flex h-full flex-col overflow-hidden">
              <div
                className="min-h-52 border-b border-[color:var(--line)] bg-cover bg-center px-6 py-6"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(27,20,15,0.35), rgba(27,20,15,0.78)), url(${resolveCatImageUrl(cat.heroImage, cat.slug)})`,
                }}
                role="img"
                aria-label={`${cat.name} portrait`}
              >
                <div className="flex h-full flex-col justify-between gap-6 text-[color:#f6eee4]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[color:#eed7bd]">
                      {cat.region}
                    </span>
                    <span className="text-right text-xs uppercase tracking-[0.14em] text-[color:#d8c0a4]">
                      Portrait reference
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:#e6c59b]">{cat.exhibitionLabel}</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">{cat.name}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-[color:#efe3d5]">{cat.countryOrOrigin}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-7 text-[color:var(--muted-strong)]">{cat.summary}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl border border-[color:var(--line)] bg-white/75 p-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">Coat</dt>
                    <dd className="mt-2 text-[color:var(--surface-ink)]">{cat.coat}</dd>
                  </div>
                  <div className="rounded-2xl border border-[color:var(--line)] bg-white/75 p-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">Lifespan</dt>
                    <dd className="mt-2 text-[color:var(--surface-ink)]">{cat.lifespan}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.temperament.slice(0, 3).map((trait) => (
                    <span
                      key={trait}
                      className="rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-[color:var(--accent-strong)]"
                    >
                      {trait}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[color:var(--line)] pt-5">
                  <p className="text-sm text-[color:var(--muted-strong)]">Theme: {cat.eraOrTheme}</p>
                  <Link href={`/cats/${cat.slug}`} className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-[color:var(--accent-strong)] transition hover:bg-white/70">
                    Open portrait →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="museum-card px-6 py-10 text-center sm:px-8" aria-live="polite">
          <span className="eyebrow">No matches</span>
          <h2 className="section-title mt-5">No breeds match this combination yet.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">
            Try a wider region, switch temperament, or clear the search to reopen the full museum catalogue.
          </p>
          <button type="button" onClick={resetFilters} className="cta-primary mt-8">
            Reset and show all breeds
          </button>
        </section>
      )}
    </div>
  );
}
