import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  noindex?: boolean;
}): Metadata {
  const ogImages =
    image === null
      ? undefined
      : [{ url: image ?? "/opengraph-image", width: 1200, height: 630, alt: title }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
