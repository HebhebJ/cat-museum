import Link from "next/link";

const visitingNotes = [
  {
    title: "Orientation",
    description:
      "If you are new here, begin with the homepage and follow the main call-to-action trail. The pages are arranged like rooms, so each one should suggest the next stop without forcing you into a rigid tour.",
  },
  {
    title: "Digital etiquette",
    description:
      "Take your time with the longer captions, use the keyboard if that is your preferred way to move, and treat the quieter sections as reading rooms rather than rushed galleries.",
  },
  {
    title: "For curious correspondents",
    description:
      "Write if you have a breed suggestion, notice a factual gap, or want to discuss editorial collaboration. The contact path is intentionally simple in V1: one clear mailbox, no maze.",
  },
] as const;

const accessPoints = [
  {
    label: "Curatorial desk",
    value: "curator@catmuseum.gallery",
    href: "mailto:curator@catmuseum.gallery?subject=Cat%20Museum%20inquiry",
    note: "General questions, exhibit ideas, and thoughtful cat correspondence.",
  },
  {
    label: "Collection guidance",
    value: "Browse the world rooms",
    href: "/world",
    note: "A route for visitors who prefer geography as their first map of the collection.",
  },
  {
    label: "Quiet self-guided tour",
    value: "Open breed portraits",
    href: "/breeds",
    note: "Ideal if you want a structured, fact-rich path through the museum.",
  },
] as const;

export function VisitDetails() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <article className="museum-card p-6 sm:p-8">
        <span className="eyebrow">How to explore</span>
        <h2 className="section-title mt-5">A visit page should feel like guidance, not housekeeping.</h2>
        <div className="mt-8 grid gap-4">
          {visitingNotes.map((note, index) => (
            <section key={note.title} className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-[color:var(--surface-ink)]">{note.title}</h3>
                <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs uppercase tracking-[0.12em] text-[color:var(--accent-strong)]">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7">{note.description}</p>
            </section>
          ))}
        </div>
      </article>

      <aside className="museum-card p-6 sm:p-8">
        <span className="eyebrow">Contact & guidance</span>
        <h2 className="section-title mt-5">Three clear ways to continue the visit.</h2>
        <div className="mt-8 space-y-4">
          {accessPoints.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5 transition hover:bg-white"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">{item.label}</p>
              <p className="mt-2 text-xl font-semibold text-[color:var(--surface-ink)]">{item.value}</p>
              <p className="mt-3 text-sm leading-7">{item.note}</p>
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
