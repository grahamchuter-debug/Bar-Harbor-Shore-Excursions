import type { Metadata } from "next";
import { createExcursionPage } from "@/lib/excursion-page";
import { getExcursion } from "@/lib/excursions";
import { HERO_IMAGE, HERO_IMAGE_ALT, absoluteUrl, pageMetadata } from "@/lib/site";

const slug = "cadillac-mountain-shore-excursion";
const excursion = getExcursion(slug)!;
const { Page } = createExcursionPage(slug);

const baseMeta = pageMetadata({
  title: "Bar Harbor to Cadillac Mountain Shore Excursion — Acadia Summit",
  description:
    "Bar Harbor to Cadillac Mountain shore excursion — summit views over Frenchman Bay, transfer time from the town pier, reservations, and cruise-day return planning.",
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
