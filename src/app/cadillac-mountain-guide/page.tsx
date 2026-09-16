import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/cadillac-mountain-guide";

export const metadata: Metadata = pageMetadata({
  title: "Cadillac Mountain Guide — From Bar Harbor Cruise Arrival",
  description:
    "Cadillac Mountain from Bar Harbor for cruise passengers — summit access, vehicle reservations, weather, and realistic timing from the town pier.",
  path,
});

export default function CadillacMountainGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Cadillac Mountain Guide",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Cadillac Mountain Guide" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Cadillac Mountain Guide" }]}
        />
        <PageHero
          eyebrow="Destination guide"
          title="Cadillac Mountain guide"
          subtitle="Summit views, access rules, and cruise-day expectations for Acadia's highest peak."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Cadillac from a cruise ship">
            <p>
              Cadillac Mountain rises 1,530 feet above Frenchman Bay — the highest
              point on the North Atlantic seaboard. Cruise schedules rarely align
              with sunrise crowds, but afternoon summit visits still deliver dramatic
              panoramas when fog lifts.
            </p>
            <p>
              Plan roughly 15–20 minutes by road from the town pier / cruise tender
              landing to the summit road, plus time for park entry and parking. Summit
              weather is often cooler and windier than harbour level.
            </p>
          </GuideSection>
          <GuideSection title="Access and reservations">
            <p>
              Vehicle reservations have applied to Cadillac summit access in recent
              peak seasons. Organised shore excursions typically handle timed entry;
              independent visitors should confirm current National Park Service rules
              before renting a car. Fog can erase views — operators cannot guarantee
              clear panoramas.
            </p>
            <p>
              For full port-day context including how much time you need, see{" "}
              <Link
                href="/acadia-national-park-from-a-cruise-ship/"
                className="text-blue-800 hover:underline"
              >
                visiting Acadia from a cruise ship
              </Link>
              . Cruise passengers asking about sunrise should read{" "}
              <Link
                href="/cadillac-mountain-sunrise-vs-cruise-visit/"
                className="text-blue-800 hover:underline"
              >
                Cadillac sunrise vs cruise visit
              </Link>
              . Summit tours are listed in our{" "}
              <Link
                href="/cadillac-mountain-shore-excursion/"
                className="text-blue-800 hover:underline"
              >
                Cadillac Mountain shore excursion
              </Link>{" "}
              guide.
            </p>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
