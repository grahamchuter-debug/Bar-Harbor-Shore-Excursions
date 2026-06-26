import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/one-day-in-bar-harbor-from-a-cruise-ship";

export const metadata: Metadata = pageMetadata({
  title: "One Day In Bar Harbor From A Cruise Ship — Itinerary Guide",
  description:
    "Sample itineraries for 4, 6, and 8 hours ashore in Bar Harbor, Maine — Acadia, village walks, and return-to-ship timing.",
  path,
});

export default function OneDayPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "One Day In Bar Harbor From A Cruise Ship",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "One Day In Bar Harbor" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "One Day In Bar Harbor" }]}
        />
        <PageHero
          eyebrow="Itinerary guide"
          title="One day in Bar Harbor from a cruise ship"
          subtitle="Practical half-day and full-day plans — 4, 6, and 8 hours ashore."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Match hours to expectations">
            <p>
              Four hours suits downtown walking. Six hours opens a condensed Acadia
              loop. Eight hours allows fuller park coverage. Detailed timing for each
              scenario is in our{" "}
              <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 hover:underline">
                Acadia from a cruise ship
              </Link>{" "}
              guide.
              Cadillac sunrise is rarely possible on cruise schedules — see{" "}
              <Link
                href="/cadillac-mountain-sunrise-vs-cruise-visit"
                className="text-blue-800 hover:underline"
              >
                sunrise vs cruise visit
              </Link>
              .
            </p>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
