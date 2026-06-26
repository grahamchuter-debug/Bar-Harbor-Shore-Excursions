import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/things-to-do-in-bar-harbor-from-a-cruise-ship";

export const metadata: Metadata = pageMetadata({
  title: "Things To Do In Bar Harbor From A Cruise Ship",
  description:
    "Things to do in Bar Harbor from a cruise ship — Acadia National Park, Cadillac Mountain, whale watching, village walks, and port-day ideas.",
  path,
});

export default function ThingsToDoPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Things To Do In Bar Harbor From A Cruise Ship",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Things To Do" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Things To Do" }]}
        />
        <PageHero
          eyebrow="Planning guide"
          title="Things to do in Bar Harbor from a cruise ship"
          subtitle="Acadia, Cadillac Mountain, whale watching, and walkable harbour highlights."
        />
        <div className="mt-10 space-y-10">
          <GuideSection title="Top experiences">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 hover:underline">
                  Acadia National Park
                </Link>{" "}
                — the headline reason ships call here
              </li>
              <li>
                <Link href="/cadillac-mountain-guide" className="text-blue-800 hover:underline">
                  Cadillac Mountain
                </Link>{" "}
                — summit panoramas over Frenchman Bay (
                <Link
                  href="/cadillac-mountain-sunrise-vs-cruise-visit"
                  className="text-blue-800 hover:underline"
                >
                  sunrise vs cruise visit
                </Link>
                )
              </li>
              <li>Whale watching from Frenchman Bay piers</li>
              <li>Shore Path and downtown Bar Harbor village</li>
            </ul>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
