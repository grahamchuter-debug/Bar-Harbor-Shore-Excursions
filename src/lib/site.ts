export const SITE_NAME = "Bar Harbor Shore Excursions";
export const SITE_URL = "https://barharborshoreexcursions.com";
export const SITE_DESCRIPTION =
  "Independent shore excursion guides for cruise passengers visiting Bar Harbor, Maine — Acadia National Park, Cadillac Mountain, Park Loop Road, whale watching, and Maine & New England port planning.";
export const GEO_LABEL = "Bar Harbor, Maine";

export const HERO_IMAGE = "/images/bar-harbor-hero.png";
export const HERO_IMAGE_ALT =
  "Sunrise view from Cadillac Mountain summit in Acadia National Park, overlooking mist-covered Porcupine Islands in Frenchman Bay and the coastal town of Bar Harbor, Maine";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageTitle(title: string): string {
  return title;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(HERO_IMAGE);
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle(title),
      description,
      url,
      type: "website" as const,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: ogImage, alt: HERO_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: pageTitle(title),
      description,
      images: [ogImage],
    },
  };
}
