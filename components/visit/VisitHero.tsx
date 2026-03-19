import Link from "next/link";

export function VisitHero() {
  return (
    <section className="museum-card overflow-hidden px-6 py-8 sm:px-8 md:px-12 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="space-y-6">
          <span className="eyebrow">Visit the museum</span>
          <div className="space-y-5">
            <h1 className="display-title max-w-4xl text-[color:var(--surface-ink)]">
              Plan a calm digital visit, then write to the curatorial desk.
            </h1>
            <p className="lede max-w-2xl">
              This wing turns museum etiquette into friendly guidance: how to wander the collection, where to begin, and how to send a note if you want to suggest a breed, exhibition thread, or collaboration.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="mailto:curator@catmuseum.gallery?subject=Cat%20Museum%20inquiry" className="cta-primary">
              Email the curatorial desk
            </Link>
            <Link href="/exhibits" className="cta-secondary">
              Start with the exhibit trail
            </Link>
          </div>

          <div className="grid gap-4 border-t border-[color:var(--line)] pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Digital hours</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--muted-strong)]">Open daily, best enjoyed with a slow scroll and a curious eye.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Recommended route</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--muted-strong)]">Entrance hall → Exhibits → World rooms → Breed portraits.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Response note</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--muted-strong)]">General inquiries usually deserve a thoughtful reply within two museum mornings.</p>
            </div>
          </div>
        </div>

        <aside className="museum-card grid gap-4 p-5 sm:p-6" aria-label="Visitor essentials">
          <div className="rounded-[1.5rem] border border-[color:var(--line)] bg-[radial-gradient(circle_at_top,#f0dcc3,transparent_60%),linear-gradient(180deg,#2b221d_0%,#17110d_100%)] p-6 text-[color:#f8efe3]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:#e4c39a]">Visitor essentials</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">No ticket needed, only curiosity.</h2>
            <p className="mt-4 text-sm leading-7 text-[color:#dbc8b5]">
              The Cat Museum is a digital gallery, so every room is available from your sofa, train seat, or late-night study desk. Bring headphones only if you enjoy dramatic silence.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="rounded-[1.35rem] border border-[color:var(--line)] bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Best first stop</p>
              <p className="mt-2 text-lg font-semibold text-[color:var(--surface-ink)]">Featured exhibits</p>
              <p className="mt-2 text-sm leading-7">Start with the narrative rooms if you want atmosphere before taxonomy.</p>
            </div>
            <div className="rounded-[1.35rem] border border-[color:var(--line)] bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">Quiet corner</p>
              <p className="mt-2 text-lg font-semibold text-[color:var(--surface-ink)]">Breed portraits</p>
              <p className="mt-2 text-sm leading-7">Use the breed wing when you want concise facts, traits, and origin notes.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
