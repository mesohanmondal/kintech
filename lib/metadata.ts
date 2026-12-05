import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kintech.agency";

export function localizedMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonical = normalizedPath || "/";
  const socialImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "KinTech - Ideas into digital reality",
  };

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "KinTech",
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.url],
    },
  };
}
