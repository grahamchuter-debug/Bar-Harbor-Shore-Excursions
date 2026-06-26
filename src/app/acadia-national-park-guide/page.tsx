import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/acadia-national-park-guide";

export const metadata: Metadata = pageMetadata({
  title: "Acadia National Park Guide — Bar Harbor Cruise Visitors",
  description:
    "Acadia National Park guide for cruise passengers — landmarks, seasons, Park Loop Road, and how to plan from Bar Harbor, Maine.",
  path,
});

export default function AcadiaNationalParkGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Acadia National Park Guide",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Acadia National Park Guide" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Acadia National Park Guide" }]}
        />
        <PageHero
          eyebrow="Destination guide"
          title="Acadia National Park guide"
          subtitle="Landmarks, seasons, and planning context for cruise passengers visiting from Bar Harbor."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Planning from a cruise ship">
            <p>
              Acadia protects the coast and summits of Mount Desert Island. Cruise
              passengers reach the park from Bar Harbor — start with our definitive{" "}
              <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 hover:underline">
                Acadia from a cruise ship
              </Link>{" "}
              guide for timing, logistics, and excursion comparisons.
            </p>
            <p>
              Key landmarks include Cadillac Mountain, Park Loop Road, Sand Beach,
              Thunder Hole, Jordan Pond, and Otter Cliffs. Before assuming you will
              see Cadillac sunrise on a port day, read our{" "}
              <Link
                href="/cadillac-mountain-sunrise-vs-cruise-visit"
                className="text-blue-800 hover:underline"
              >
                Cadillac sunrise vs cruise visit
              </Link>{" "}
              guide. Peak season runs June through October; shoulder months bring fewer
              crowds but less predictable weather.
            </p>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
