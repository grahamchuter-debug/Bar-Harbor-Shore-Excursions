import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { ExcursionCard } from "@/components/ExcursionCard";
import { excursions } from "@/lib/excursions";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/best-bar-harbor-shore-excursions";

export const metadata: Metadata = pageMetadata({
  title: "Best Bar Harbor Shore Excursions — Ranked For Cruise Passengers",
  description:
    "Best Bar Harbor shore excursions ranked by port time, return confidence, and first-visit value — Acadia, Cadillac Mountain, whales, and village tours.",
  path,
});

export default function BestExcursionsPage() {
  const ranked = [...excursions].sort((a, b) => {
    const order = { High: 0, Moderate: 1, Tight: 2 };
    return order[a.returnConfidence] - order[b.returnConfidence];
  });

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Best Bar Harbor Shore Excursions",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Best Excursions" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Best Excursions" }]}
        />
        <PageHero
          eyebrow="Curated ranking"
          title="Best Bar Harbor shore excursions"
          subtitle="Ranked by return confidence and first-visit value for cruise passengers."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Acadia planning first">
            <p>
              Most first-time visitors should start with our{" "}
              <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 hover:underline">
                Acadia from a cruise ship
              </Link>{" "}
              authority guide before choosing a tour — it explains how much time you
              need and whether independent travel is realistic.
            </p>
          </GuideSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {ranked.map((e) => (
              <ExcursionCard key={e.slug} excursion={e} />
            ))}
          </div>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
