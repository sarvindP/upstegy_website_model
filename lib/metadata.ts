import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

type PageMetadataInput = {
  /** Short page title without site name (appended automatically). */
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

const defaultDescription = clamp(
  siteConfig.shortDescription,
  155,
);

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const fullTitle = clamp(`${title} | ${siteConfig.businessName}`, 60);
  const metaDescription = clamp(description, 155);
  const siteUrl = getSiteUrl();
  const canonical = `${siteUrl}${path === "/" ? "" : path}`;

  return {
    title: fullTitle,
    description: metaDescription,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale.replace("-", "_"),
      url: canonical,
      siteName: siteConfig.businessName,
      title: fullTitle,
      description: metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

const homeMetadata = createPageMetadata({
  title: "Home",
  description: defaultDescription,
  path: "/",
});

export const rootMetadata: Metadata = {
  ...homeMetadata,
  title: siteConfig.defaultMetadataTitle,
  openGraph: {
    ...homeMetadata.openGraph,
    title: siteConfig.defaultMetadataTitle,
  },
  twitter: {
    ...homeMetadata.twitter,
    title: siteConfig.defaultMetadataTitle,
  },
};