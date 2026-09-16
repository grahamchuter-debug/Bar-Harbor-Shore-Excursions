import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideRelatedLinks } from "@/components/GuideRelatedLinks";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/park-loop-road-guide";

export const metadata: Metadata = pageMetadata({
  title: "Park Loop Road from Bar Harbor — Acadia Cruise-Day Guide",
  description:
    "Park Loop Road from Bar Harbor for cruise passengers — Thunder Hole, Sand Beach, Otter Cliff, Jordan Pond, driving tips, and realistic port-day routing.",
  path,
});

export default function ParkLoopRoadGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Park Loop Road Guide",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Park Loop Road Guide" }]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Park Loop Road Guide" }]}
        />
        <PageHero
          eyebrow="Destination guide"
          title="Park Loop Road guide"
          subtitle="Acadia's scenic coastal loop — key stops and cruise-day routing from Bar Harbor."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="What the loop delivers">
            <p>
              The 27-mile Park Loop Road links Acadia&apos;s most iconic coastal scenes —
              Thunder Hole, Sand Beach, Otter Cliff, and the Jordan Pond area. One-way
              sections and summer parking demand favour organised tours or early
              independent starts from downtown Bar Harbor.
            </p>
          </GuideSection>
          <GuideSection title="Cruise-day timing from Bar Harbor">
            <p>
              Allow roughly 15–25 minutes by road from the town pier / cruise tender
              landing to common Park Loop entrances, plus tender time ashore. A
              condensed highlight loop often fits a five-to-six-hour port call; a fuller
              coastal circuit with photo stops prefers six or more hours and still needs
              a 45–60 minute return buffer before all-aboard.
            </p>
            <p>
              Independent drivers should expect summer parking pressure at Sand Beach
              and Thunder Hole. Organised tours absorb routing and timed stops so you
              can focus on views rather than lot hunting.
            </p>
          </GuideSection>
          <GuideSection title="Pairing with Cadillac Mountain">
            <p>
              Many cruise-day itineraries combine a partial loop with a{" "}
              <Link
                href="/cadillac-mountain-guide/"
                className="text-blue-800 hover:underline"
              >
                Cadillac Mountain
              </Link>{" "}
              summit stop. Understand sunrise limitations via our{" "}
              <Link
                href="/cadillac-mountain-sunrise-vs-cruise-visit/"
                className="text-blue-800 hover:underline"
              >
                sunrise vs cruise visit
              </Link>{" "}
              guide before planning around dawn.
            </p>
          </GuideSection>
          <GuideRelatedLinks
            guides={[
              { label: "Acadia from a cruise ship", href: "/acadia-national-park-from-a-cruise-ship" },
              {
                label: "Cadillac sunrise vs cruise visit",
                href: "/cadillac-mountain-sunrise-vs-cruise-visit",
              },
            ]}
            excursions={[{ label: "Acadia National Park tour", href: "/acadia-national-park-shore-excursion" }]}
          />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
