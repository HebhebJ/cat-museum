import type { Metadata } from "next";

import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { VisitDetails } from "@/components/visit/VisitDetails";
import { VisitHero } from "@/components/visit/VisitHero";
import { VisitHours } from "@/components/visit/VisitHours";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Visit the Cat Museum | Hours, guidance, and contact",
  description:
    "Plan a digital visit to the Cat Museum with playful opening hours, visitor guidance, and a clear curatorial contact path.",
  pathname: "/visit",
});

export default function VisitPage() {
  return (
    <>
      <Section className="pb-10 pt-8 sm:pt-14">
        <PageShell>
          <VisitHero />
        </PageShell>
      </Section>

      <Section className="py-10">
        <PageShell>
          <VisitDetails />
        </PageShell>
      </Section>

      <Section className="py-10">
        <PageShell>
          <VisitHours />
        </PageShell>
      </Section>
    </>
  );
}
