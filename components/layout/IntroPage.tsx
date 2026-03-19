import Link from "next/link";

import { PageShell } from "./PageShell";
import { Section } from "./Section";

type IntroPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  tertiaryHref?: string;
  tertiaryLabel?: string;
  notes?: readonly string[];
};

export function IntroPage({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  tertiaryHref,
  tertiaryLabel,
  notes,
}: IntroPageProps) {
  return (
    <Section className="pb-10 pt-8 sm:pt-14">
      <PageShell>
        <div className="museum-card px-6 py-10 sm:px-8 md:px-12 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <span className="eyebrow">{eyebrow}</span>
              <h1 className="section-title mt-6 max-w-3xl">{title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--muted-strong)]">{description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={primaryHref} className="cta-primary">
                  {primaryLabel}
                </Link>
                <Link href={secondaryHref} className="cta-secondary">
                  {secondaryLabel}
                </Link>
                {tertiaryHref && tertiaryLabel ? (
                  <Link
                    href={tertiaryHref}
                    className="inline-flex items-center justify-center rounded-full border border-[color:var(--line)] px-5 py-3 text-sm font-semibold text-[color:var(--surface-ink)] transition hover:bg-white/75"
                  >
                    {tertiaryLabel}
                  </Link>
                ) : null}
              </div>
            </div>

            {notes?.length ? (
              <div className="grid gap-4">
                {notes.map((note, index) => (
                  <div key={note} className="rounded-[1.5rem] border border-[color:var(--line)] bg-white/70 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">0{index + 1}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted-strong)]">{note}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </PageShell>
    </Section>
  );
}
