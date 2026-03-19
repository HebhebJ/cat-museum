import type { Metadata } from "next";

import { siteTitle } from "@/lib/site-data";

type BuildMetadataInput = {
  title: string;
  description: string;
  pathname?: string;
};

const siteDescription =
  "An editorial-style cat museum with curated exhibits, breed portraits, regional stories, and a warm gallery-inspired design.";

const siteUrl = "https://cat-museum.example";

export const siteMetadata = {
  title: siteTitle,
  description: siteDescription,
  siteUrl,
};

export function buildMetadata({ title, description, pathname = "/" }: BuildMetadataInput): Metadata {
  const url = new URL(pathname, siteUrl).toString();

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteTitle,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
