import type { Metadata } from "next";
import { portfolioData, siteUrl, type Locale } from "@/data/portfolio";

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = portfolioData[locale];
  const canonicalPath = locale === "fr" ? "/" : "/en";

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        fr: "/",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_SN" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_SN"],
      url: `${siteUrl}${canonicalPath}`,
      title: meta.title,
      description: meta.description,
      siteName: "Mouhammad Ndour",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
