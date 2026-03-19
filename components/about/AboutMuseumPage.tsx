import Link from "next/link";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";

const curatorialPrinciples = [
  {
    title: "Cats as cultural subjects",
    description:
      "The museum treats cats as symbols, companions, and design icons shaped by climate, craft, and human imagination rather than as isolated pet profiles.",
  },
  {
    title: "Editorial over encyclopedic",
    description:
      "Each room is written to feel selected and framed, with enough context to be memorable without collapsing into a giant wall of facts.",
  },
  {
    title: "Calm digital wandering",
    description:
      "Layouts prioritise pace, readability, and clear wayfinding so the visitor can drift between pages the way they would move through a quiet museum wing.",
  },
] as const;

const museumRooms = [
  {
    eyebrow: "Collection method",
    title: "How the museum is assembled",
    description:
      "The Cat Museum is built from a local, reusable collection of cat stories and breed notes. That structure keeps the experience coherent: homepage highlights, breed pages, and regional rooms all draw from the same curatorial base instead of becoming disconnected one-off layouts.",
    accent: "Type-first, story-aware, ready for future exhibits.",
  },
  {
    eyebrow: "Curatorial voice",
    title: "What visitors should feel here",
    description:
      "This project aims for the tone of a contemporary gallery catalogue—warm, informed, and slightly theatrical. The copy invites curiosity, the cards behave like exhibit labels, and the navigation is meant to feel like moving between rooms rather than tabs in a dashboard.",
    accent: "Slow looking, clear hierarchy, no catalogue dump.",
  },
] as const;

const visitorValues = [
  "Readable on mobile without shrinking into tiny museum-label text.",
  "Consistent visual language across hero blocks, cards, and callouts.",
  "Accessible structure with one clear page heading and semantic sections.",
] as const;

export function AboutMuseumPage() {
  return (
    <>
      <Section className="pb-8 pt-8 sm:pt-14">
        <PageShell>
          <div className="museum-card overflow-hidden px-6 py-10 sm:px-8 md:px-12 md:py-14">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="space-y-5">
                <span className="eyebrow">About the museum</span>
                <h1 className="section-title max-w-4xl text-[color:var(--surface-ink)]">
                  A digital museum that frames cats through story, geography, and curatorial mood.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">
                  Cat Museum exists to make cat discovery feel more like walking through a designed exhibition than scrolling a pet directory.
                  The project turns breeds, regions, and feline folklore into a calm editorial experience with a clear point of view.
                </p>
              </div>

              <aside className="rounded-[1.6rem] border border-[color:var(--line)] bg-[rgba(255,251,245,0.78)] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Museum intent</p>
                <ul className="mt-4 space-y-4">
                  {visitorValues.map((value, index) => (
                    <li key={value} className="flex gap-4">
                      <span className="mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                        0{index + 1}
                      </span>
                      <p className="text-sm leading-7 text-[color:var(--muted-strong)]">{value}</p>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </PageShell>
      </Section>

      <Section className="py-10">
        <PageShell>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <span className="eyebrow">Curatorial principles</span>
              <h2 className="section-title">Why the museum is shaped this way.</h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--muted-strong)]">
              The point is not to collect every possible fact. It is to stage a memorable route through cats as design, heritage, and atmosphere.
            </p>
          </div>

          <div className="museum-grid md:grid-cols-3">
            {curatorialPrinciples.map((principle) => (
              <article key={principle.title} className="museum-card h-full p-6 sm:p-7">
                <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]">{principle.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[color:var(--muted-strong)]">{principle.description}</p>
              </article>
            ))}
          </div>
        </PageShell>
      </Section>

      <Section className="py-10">
        <PageShell>
          <div className="museum-card p-6 sm:p-8 md:p-10">
            <div className="grid gap-5 lg:grid-cols-2">
              {museumRooms.map((room) => (
                <article key={room.title} className="rounded-[1.5rem] border border-[color:var(--line)] bg-white/70 p-6 sm:p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                    {room.eyebrow}
                  </span>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[color:var(--surface-ink)]">{room.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--muted-strong)]">{room.description}</p>
                  <p className="mt-6 border-t border-[color:var(--line)] pt-4 text-sm font-medium text-[color:var(--surface-ink)]">
                    {room.accent}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </PageShell>
      </Section>

      <Section className="pt-10">
        <PageShell>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="museum-card p-6 sm:p-8">
              <span className="eyebrow">Looking ahead</span>
              <h2 className="section-title mt-5">Built to expand without losing its voice.</h2>
              <p className="mt-5 text-base leading-8 text-[color:var(--muted-strong)]">
                Future exhibit pages, regional stories, and visitor guidance can grow from this structure while keeping the same warm palette,
                restrained typography, and exhibition-style pacing.
              </p>
            </article>

            <article className="museum-card p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">Continue the walk</span>
                  <h2 className="section-title mt-5">Move from premise to collection.</h2>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Link href="/breeds" className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5 transition hover:bg-white">
                  <h3 className="text-xl font-semibold text-[color:var(--surface-ink)]">Browse breed portraits</h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--muted-strong)]">
                    Follow the collection into the breed wing and see how the museum voice translates into reusable catalogue cards.
                  </p>
                </Link>
                <Link href="/visit" className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5 transition hover:bg-white">
                  <h3 className="text-xl font-semibold text-[color:var(--surface-ink)]">Read visitor information</h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--muted-strong)]">
                    Step into the practical room next for etiquette, orientation, and the museum’s digital visitor framing.
                  </p>
                </Link>
              </div>
            </article>
          </div>
        </PageShell>
      </Section>
    </>
  );
}
