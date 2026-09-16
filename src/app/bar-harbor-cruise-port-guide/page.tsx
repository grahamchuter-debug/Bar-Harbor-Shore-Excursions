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
  title: "Bar Harbor Cruise Port Guide — Tender Landing & Town Pier",
  description:
    "Bar Harbor cruise port guide — most large ships anchor and tender to the town pier, walking distances downtown, taxis to Acadia, and return-to-ship timing.",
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
              the Bar Harbor town pier. Smaller vessels may dock at the harbourfront on
              some calls. Arrangements vary by ship and day — do not assume every
              sailing tenders, and do not assume every sailing docks.
            </p>
            <p>
              Downtown shops, the Shore Path, and whale-watch piers are walkable from
              typical tender landings. Build buffer for tender queues on busy summer
              mornings and afternoons.
            </p>
          </GuideSection>
          <GuideSection title="Getting around from the town pier">
            <p>
              From the cruise arrival point in town you can walk Main Street, Agamont
              Park, and the Shore Path without a vehicle. Taxis and rideshares serve
              Hulls Cove and Park Loop Road entrances; Island Explorer shuttle service
              runs seasonally. Organised shore excursions typically include pickup near
              the tender landing.
            </p>
          </GuideSection>
          <GuideSection title="Reaching Acadia">
            <p>
              Acadia National Park is minutes by road but not walkable to major
              highlights from the town pier. Organised shore excursions are the most
              reliable option for cruise passengers with fixed all-aboard times. Read
              our full{" "}
              <Link
                href="/acadia-national-park-from-a-cruise-ship/"
                className="text-blue-800 hover:underline"
              >
                Acadia from a cruise ship
              </Link>{" "}
              guide for distance, timing, and excursion advice — and keep 45–60 minutes
              before all-aboard for tender lines and harbour traffic.
            </p>
          </GuideSection>
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
