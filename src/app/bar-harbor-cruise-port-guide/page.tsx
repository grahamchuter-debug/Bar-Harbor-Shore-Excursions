import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/bar-harbor-cruise-port-guide";

export const metadata: Metadata = pageMetadata({
  title: "Bar Harbor Cruise Port Guide — Tenders, Walking & Acadia Access",
  description:
    "Bar Harbor cruise port guide — where ships dock and tender, walking distances, taxis, weather, and access to Acadia National Park.",
  path,
});

export default function BarHarborCruisePortGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Bar Harbor Cruise Port Guide",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Bar Harbor Cruise Port Guide" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Bar Harbor Cruise Port Guide" }]}
        />
        <PageHero
          eyebrow="Port authority"
          title="Bar Harbor cruise port guide"
          subtitle="Tenders, downtown walking, and how cruise passengers reach Acadia National Park."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Where ships arrive">
            <p>
              Most large cruise ships anchor in Frenchman Bay and tender passengers to
              the Bar Harbor town pier. Smaller vessels may dock at the harbourfront.
              Downtown shops, the Shore Path, and whale-watch piers are walkable from
              typical tender landings.
            </p>
          </GuideSection>
          <GuideSection title="Reaching Acadia">
            <p>
              Acadia National Park is minutes by road but not walkable to major
              highlights from the pier. Organised shore excursions are the most
              reliable option for cruise passengers. Read our full{" "}
              <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 hover:underline">
                Acadia from a cruise ship
              </Link>{" "}
              guide for distance, timing, and excursion advice.
            </p>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
