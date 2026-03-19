import type { Metadata } from "next";

import { AboutMuseumPage } from "@/components/about/AboutMuseumPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About the Museum | Cat Museum",
  description:
    "Learn the curatorial premise behind Cat Museum: a digital editorial space that frames cats through story, geography, and exhibition-style design.",
  pathname: "/about",
});

export default function AboutPage() {
  return <AboutMuseumPage />;
}
