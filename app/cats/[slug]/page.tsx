import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CatDetailPage } from "@/components/cat-detail/CatDetailPage";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { getAllCats, getCatBySlug } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

type CatPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllCats().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CatPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCatBySlug(slug);

  if (!cat) {
    return buildMetadata({
      title: "Cat not found | Cat Museum",
      description: "The requested cat portrait could not be found in the Cat Museum collection.",
      pathname: `/cats/${slug}`,
    });
  }

  return buildMetadata({
    title: `${cat.name} | Cat Museum`,
    description: `${cat.name} from ${cat.countryOrOrigin}. ${cat.summary}`,
    pathname: `/cats/${cat.slug}`,
  });
}

export default async function CatDetailRoute({ params }: CatPageProps) {
  const { slug } = await params;
  const cat = getCatBySlug(slug);

  if (!cat) {
    notFound();
  }

  const relatedCats = cat.relatedSlugs
    .map((relatedSlug) => getCatBySlug(relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined);

  return (
    <Section className="pb-12 pt-8 sm:pt-14">
      <PageShell>
        <CatDetailPage cat={cat} relatedCats={relatedCats} />
      </PageShell>
    </Section>
  );
}
