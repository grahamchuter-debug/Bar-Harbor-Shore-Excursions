import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerSnapshot } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideRelatedLinks } from "@/components/GuideRelatedLinks";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { ReturnToShipBlock } from "@/components/ReturnToShipBlock";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/cadillac-mountain-sunrise-vs-cruise-visit";

const faqs = [
  {
    question: "Can cruise passengers see sunrise on Cadillac Mountain?",
    answer:
      "Almost never on a standard port day. Cruise ships typically arrive between mid-morning and late morning after tender operations begin. Cadillac sunrise requires pre-dawn arrival — often before 5:00 a.m. in summer and even earlier in winter — which is incompatible with cruise schedules and National Park reservation windows.",
  },
  {
    question: "Is Cadillac Mountain worth visiting from a cruise ship?",
    answer:
      "Yes. Daytime summit visits deliver panoramic views over Frenchman Bay, the Porcupine Islands, and Acadia's ridgelines. You miss the famous first-light experience, but afternoon and late-morning visits remain one of the strongest highlights of a Bar Harbor port day.",
  },
  {
    question: "How long do you spend at Cadillac Mountain?",
    answer:
      "Most organised tours allow 30–60 minutes at the summit for photos and short walks on paved paths. Combined Cadillac and Park Loop Road itineraries may allocate up to 90 minutes when traffic and weather cooperate.",
  },
  {
    question: "Is Cadillac Mountain suitable for children?",
    answer:
      "Yes, with supervision. Summit paths are short and mostly paved, but exposed edges and busy parking areas require attention with young children. Cooler summit temperatures mean an extra layer even on mild harbour days.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cadillac Mountain Sunrise vs A Cruise Visit — Bar Harbor Guide",
  description:
    "Honest guide for cruise passengers — can you see Cadillac Mountain sunrise from a cruise ship, what you can realistically experience, photography tips, and best ways to visit Acadia's summit.",
  path,
});

export default function CadillacSunriseVsCruisePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Cadillac Mountain Sunrise vs A Cruise Visit",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Cadillac Sunrise vs Cruise Visit" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Cadillac Sunrise vs Cruise Visit" },
          ]}
        />
        <PageHero
          eyebrow="Authority guide"
          title="Cadillac Mountain Sunrise vs A Cruise Visit"
          subtitle="What cruise passengers can realistically experience during a day in Bar Harbor."
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerSnapshot
            intro="Cadillac Mountain is Acadia's headline summit — but the celebrated sunrise experience and a typical cruise port day follow completely different clocks."
            fields={{
              timeInPort: "6–9 hours typical; sunrise needs pre-dawn",
              bestFor: "Summit views, photography, park combos",
              activityLevel: "Easy — short paved paths at summit",
              familyFriendly: "Good with supervision near edges",
              returnToShip: "High for daytime summit tours",
              popularTypes: "Park tours, summit-focused vans",
            }}
          />

          <GuideSection title="Why Cadillac Mountain is famous">
            <p>
              Cadillac Mountain rises 1,530 feet above sea level — the highest point
              on the United States Atlantic coast north of Brazil. From the summit
              you look across Frenchman Bay toward Bar Harbor&apos;s cruise anchorage,
              the Porcupine Islands, and the folded granite ridges of{" "}
              <Link
                href="/acadia-national-park-guide"
                className="text-blue-800 hover:underline"
              >
                Acadia National Park
              </Link>
              .
            </p>
            <p className="mt-3">
              Native Wabanaki people knew this peak long before European charts
              labelled it Green Mountain; the name Cadillac honours Antoine de la
              Mothe Cadillac. Today the summit road and short walking paths make it
              one of the most visited viewpoints in the National Park Service system
              — a magnet for photographers, first-time park visitors, and anyone
              wanting a single frame that captures coastal Maine at scale.
            </p>
          </GuideSection>

          <GuideSection title="What makes the sunrise special?">
            <p>
              Between roughly October and March, Cadillac Mountain sits at a latitude
              where the sun&apos;s first rays strike the United States here before
              anywhere else on the Atlantic seaboard. That geographic claim — plus
              the drama of watching light spill over islands and open water — draws
              thousands of visitors in the dark hours before dawn.
            </p>
            <p className="mt-3">
              Sunrise on Cadillac is an early-morning, weather-dependent ritual.
              Temperatures at the summit can sit well below harbour-level readings.
              Fog banks roll in without warning. In peak seasons the National Park
              Service manages vehicle access with timed reservations for sunrise
              slots — another layer of planning independent of cruise logistics.
            </p>
            <p className="mt-3">
              Land-based visitors who overnight on Mount Desert Island can align
              their alarm clocks with tide charts and reservation apps. Cruise
              passengers, by contrast, are still aboard ship when the best summit
              light arrives on most sailing dates.
            </p>
          </GuideSection>

          <GuideSection title="Can cruise passengers experience sunrise?">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
              <p className="font-semibold text-amber-950">
                Short answer: not on a normal port day.
              </p>
              <p className="mt-2 text-amber-950/90">
                Do not plan your Bar Harbor call around Cadillac sunrise unless your
                itinerary genuinely delivers you ashore in the pre-dawn hours — which
                standard Canada &amp; New England cruise schedules almost never do.
              </p>
            </div>
            <ul className="list-disc pl-5 space-y-2 mt-4">
              <li>
                <strong>Ship arrival times:</strong> Bar Harbor is a tender port.
                Cruise ships anchor in Frenchman Bay and shuttle passengers ashore
                by boat. Tender operations typically begin after the ship clears
                morning procedures — often hours after sunrise, even on early-arrival
                days.
              </li>
              <li>
                <strong>Summit access timing:</strong> Reaching Cadillac by road from
                the tender pier takes 20–35 minutes in normal traffic, before any
                queue at the summit parking area. Sunrise viewers aim to be on the
                mountain 30–45 minutes before the published sun time.
              </li>
              <li>
                <strong>Reservation requirements:</strong> Peak-season sunrise
                vehicle reservations sell out well in advance. Last-minute cruise
                passengers cannot reliably secure a slot even if they somehow reached
                the pier at 4:00 a.m.
              </li>
              <li>
                <strong>Return-to-ship risk:</strong> A pre-dawn independent run would
                leave you ashore without a confirmed tender back to the ship — an
                unacceptable gamble on a port day.
              </li>
            </ul>
            <p className="mt-4">
              The rare exception might be an overnight in port or a highly unusual
              itinerary that docks the previous evening and allows independent
              departure before dawn. If your sailing does not match that description,
              treat Cadillac sunrise as something to experience on a future land trip —
              not this cruise stop. Our{" "}
              <Link
                href="/acadia-national-park-from-a-cruise-ship"
                className="text-blue-800 hover:underline"
              >
                Acadia from a cruise ship
              </Link>{" "}
              guide covers broader park timing in detail.
            </p>
          </GuideSection>

          <GuideSection title="Is Cadillac Mountain still worth visiting?">
            <p>
              Absolutely. Missing sunrise does not diminish the summit experience for
              most cruise passengers. Mid-morning and afternoon light reveals layered
              blues across Frenchman Bay, defines the Porcupine Islands, and — in
              autumn — sets maple and birch foliage glowing against dark spruce.
            </p>
            <p className="mt-3">
              Wildlife watchers occasionally spot raptors riding thermals above the
              ridgeline. Short paved paths near the summit parking area suit a wide
              range of mobility levels. Pairing Cadillac with{" "}
              <Link
                href="/park-loop-road-guide"
                className="text-blue-800 hover:underline"
              >
                Park Loop Road
              </Link>{" "}
              stops — Thunder Hole, Sand Beach, or Jordan Pond — creates a balanced
              Acadia day without chasing an impossible dawn start.
            </p>
          </GuideSection>

          <GuideSection title="Best ways to visit">
            <div className="overflow-x-auto">
              <table className="mt-3 w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-left">
                    <th className="py-2 pr-4 font-semibold">Option</th>
                    <th className="py-2 pr-4 font-semibold">Best for</th>
                    <th className="py-2 font-semibold">Cruise-day notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium">Coach tour</td>
                    <td className="py-3 pr-4">First-time visitors, groups</td>
                    <td className="py-3">
                      Predictable timing; operators monitor all-aboard. See{" "}
                      <Link
                        href="/best-bar-harbor-shore-excursions"
                        className="text-blue-800 hover:underline"
                      >
                        best excursions
                      </Link>
                      .
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium">Small group</td>
                    <td className="py-3 pr-4">Fewer stops, flexible routing</td>
                    <td className="py-3">
                      Good when you want Cadillac plus one coastal highlight without
                      a full-bus pace.
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-medium">Private guide</td>
                    <td className="py-3 pr-4">Custom photography, family pacing</td>
                    <td className="py-3">
                      Highest cost but easiest to trim stops if tender departure runs
                      late.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Independent</td>
                    <td className="py-3 pr-4">Rentals, taxis, ride-shares</td>
                    <td className="py-3">
                      Possible with a rental car — summit parking fills in peak
                      season. You manage park entry fees and return timing yourself.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Use the{" "}
              <Link href="/cruise-planner" className="text-blue-800 hover:underline">
                cruise planner
              </Link>{" "}
              to match tour styles to your hours ashore, then enquire with your exact
              ship name and all-aboard time.
            </p>
          </GuideSection>

          <GuideSection title="Photography guide">
            <p>
              <strong>Morning (cruise-realistic):</strong> Haze often burns off by
              late morning, opening views toward the bay. Arrive at the summit after
              tender clearance — side light on the islands improves compared with
              harsh midday overhead sun.
            </p>
            <p className="mt-3">
              <strong>Afternoon:</strong> Warm light on granite and spruce can be
              excellent on clear days. Tour buses peak around late morning; afternoon
              summit stops may be slightly quieter when your itinerary allows.
            </p>
            <p className="mt-3">
              <strong>Cloud and fog:</strong> Do not abandon the summit when clouds
              roll through — breaks in fog create atmospheric layers photographers
              prize. Bring a lens cloth; summit moisture collects quickly.
            </p>
            <p className="mt-3">
              <strong>Fall colours:</strong> Late September through October on many
              Canada &amp; New England sailings coincides with foliage colour on the
              slopes below Cadillac. A polarising filter helps cut glare on water and
              wet rock.
            </p>
          </GuideSection>

          <GuideSection title="Cruise planning advice">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>When to go:</strong> Aim for the summit after tender
                operations stabilise — usually mid-morning on most ships. Check the{" "}
                <Link
                  href="/bar-harbor-cruise-port-guide"
                  className="text-blue-800 hover:underline"
                >
                  Bar Harbor cruise port guide
                </Link>{" "}
                for tender logistics.
              </li>
              <li>
                <strong>How long to allow:</strong> 30–60 minutes on the summit plus
                driving time from the pier. Combined park tours need five to seven
                hours ashore minimum.
              </li>
              <li>
                <strong>Return timing:</strong> Build 45–60 minutes before all-aboard
                beyond your tour&apos;s stated return. Summer traffic on Mount Desert
                Island can slow the road back to the tender pier.
              </li>
              <li>
                <strong>Weather:</strong> Summit temperatures run 10–20°F cooler
                than downtown Bar Harbor. Wind and fog are common — pack a layer even
                in August.
              </li>
            </ul>
          </GuideSection>

          <ReturnToShipBlock
            confidence="High"
            note="Daytime Cadillac summit visits on organised tours maintain high return confidence. Pre-dawn independent sunrise attempts are strongly discouraged for cruise passengers."
          />
          <FAQSection faqs={faqs} />
          <GuideRelatedLinks
            guides={[
              { label: "Acadia National Park guide", href: "/acadia-national-park-guide" },
              {
                label: "Acadia from a cruise ship",
                href: "/acadia-national-park-from-a-cruise-ship",
              },
              { label: "Park Loop Road guide", href: "/park-loop-road-guide" },
              { label: "Cadillac Mountain guide", href: "/cadillac-mountain-guide" },
              { label: "Best Bar Harbor excursions", href: "/best-bar-harbor-shore-excursions" },
              { label: "Cruise planner", href: "/cruise-planner" },
            ]}
            excursions={[
              { label: "Cadillac Mountain tour", href: "/cadillac-mountain-shore-excursion" },
              { label: "Acadia National Park tour", href: "/acadia-national-park-shore-excursion" },
            ]}
          />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
