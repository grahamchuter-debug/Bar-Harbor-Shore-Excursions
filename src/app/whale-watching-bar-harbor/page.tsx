import type { Metadata } from "next";
import { createExcursionPage } from "@/lib/excursion-page";
import { getExcursion } from "@/lib/excursions";
import { HERO_IMAGE, HERO_IMAGE_ALT, absoluteUrl, pageMetadata } from "@/lib/site";

const slug = "whale-watching-bar-harbor";
const excursion = getExcursion(slug)!;
const { Page } = createExcursionPage(slug);

const baseMeta = pageMetadata({
  title: "Bar Harbor Whale Watching for Cruise Passengers — Port-Day Guide",
  description:
    "Bar Harbor whale watching for cruise passengers — Frenchman Bay and Gulf of Maine trips, seasonal timing, walk from the tender landing, and realistic port-day planning.",
  path: excursion.path,
});

const heroImage = excursion.heroImage ?? HERO_IMAGE;
const heroImageAlt = excursion.heroImageAlt ?? HERO_IMAGE_ALT;

export const metadata: Metadata = {
  ...baseMeta,
  openGraph: {
    ...baseMeta.openGraph,
    images: [{ url: absoluteUrl(heroImage), alt: heroImageAlt }],
  },
  twitter: {
    ...baseMeta.twitter,
    images: [absoluteUrl(heroImage)],
  },
};

export default Page;
