import Link from "next/link";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";

const recoveryLinks = [
  {
    href: "/breeds",
    label: "Browse breed portraits",
    description: "Return to the main catalogue and pick up the trail from a known room.",
  },
  {
    href: "/world",
    label: "Open world rooms",
    description: "Follow the regional path if the missing page started as a geography trail.",
  },
  {
    href: "/",
    label: "Back to the entrance hall",
    description: "Reset the walk and continue from the museum homepage.",
  },
] as const;

export default function NotFound() {
  return (
    <Section className="pb-12 pt-8 sm:pt-14">
      <PageShell>
        <div className="museum-card overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <div
              className="border-b border-[color:var(--line)] px-6 py-10 text-[color:#f7efe3] sm:px-8 md:px-10 lg:border-b-0 lg:border-r lg:py-12"
              style={{
                background:
                  "radial-gradient(circle at top left, rgba(240,220,195,0.68), transparent 32%), linear-gradient(160deg, rgba(28,21,18,0.98), rgba(84,56,39,0.94))",
              }}
            >
              <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:#f1d8b8]">
                Gallery misdirection
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
                This room is missing from the museum map.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[color:#efe4d6]">
                The route may have led to an invalid cat slug, an outdated exhibit note, or a page that simply is not hung yet.
                Nothing is broken beyond this doorway — you just need a better corridor.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/breeds" className="cta-primary">
                  Browse breed portraits
                </Link>
                <Link href="/" className="cta-secondary border-white/20 bg-white/5 text-[color:#f7efe3] hover:bg-white/12">
                  Return home
                </Link>
              </div>
            </div>

            <div className="px-6 py-10 sm:px-8 md:px-10 lg:py-12">
              <div>
                <span className="eyebrow">Recovery paths</span>
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[color:var(--surface-ink)]">
                  Continue the visit without hitting a dead end.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">
                  Pick the next room based on what you were trying to find: a portrait, a region, or the main entrance.
                </p>
              </div>

              <div className="mt-8 grid gap-4">
                {recoveryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-[1.5rem] border border-[color:var(--line)] bg-white/75 p-5 transition hover:bg-white"
                  >
                    <p className="text-lg font-semibold text-[color:var(--surface-ink)]">{link.label}</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--muted-strong)]">{link.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </Section>
  );
}
