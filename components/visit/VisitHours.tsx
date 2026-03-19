const museumHours = [
  { day: "Monday to Thursday", hours: "10:00 – 20:00", note: "Best for unhurried browsing and note-taking." },
  { day: "Friday", hours: "12:00 – 22:00", note: "Late opening for visitors who prefer evening gallery energy." },
  { day: "Weekend", hours: "09:00 – 22:00", note: "A lively window for longer exhibit wandering." },
] as const;

const etiquette = [
  "Follow the internal links; they are the museum arrows on the wall.",
  "Pause on the longer exhibit text if a cat story catches you. Nothing here expires in ten seconds.",
  "If you need help, use the curatorial desk email rather than hunting for a hidden form.",
] as const;

export function VisitHours() {
  return (
    <section className="museum-card p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-4">
          <span className="eyebrow">Playful opening hours</span>
          <h2 className="section-title">Museum fiction, but practical guidance underneath.</h2>
          <p className="text-base leading-8 text-[color:var(--muted-strong)]">
            The gallery never truly closes, yet giving the visit shape helps it feel intentional. These hours are a gentle framing device for the digital experience, not a barrier.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {museumHours.map((slot) => (
              <article key={slot.day} className="rounded-[1.4rem] border border-[color:var(--line)] bg-white/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">{slot.day}</p>
                <p className="mt-2 text-2xl font-semibold text-[color:var(--surface-ink)]">{slot.hours}</p>
                <p className="mt-3 text-sm leading-7">{slot.note}</p>
              </article>
            ))}
          </div>

          <div className="rounded-[1.5rem] border border-[color:var(--line)] bg-[linear-gradient(180deg,rgba(255,251,245,0.92),rgba(244,235,222,0.94))] p-6">
            <h3 className="text-2xl font-semibold text-[color:var(--surface-ink)]">Visitor etiquette</h3>
            <ul className="mt-5 space-y-3">
              {etiquette.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-[color:var(--muted-strong)]">
                  <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
