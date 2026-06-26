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

const path = "/acadia-national-park-from-a-cruise-ship";

const faqs = [
  {
    question: "Is Acadia worth visiting from a cruise?",
    answer:
      "Yes — Bar Harbor exists largely because of Acadia National Park. A half-day park loop delivers coastal granite, forested mountains, and iconic viewpoints that define the Maine cruise experience. Few Canada & New England ports offer national-park scenery this close to the pier.",
  },
  {
    question: "Can you visit Cadillac Mountain?",
    answer:
      "Yes on most port days, via organised summit tours or park loop itineraries that include Cadillac. Vehicle reservations apply in peak season — reputable shore excursions handle entry timing. Sunrise visits rarely align with standard cruise schedules.",
  },
  {
    question: "Can I do Acadia independently?",
    answer:
      "Possible with adequate port time, a rental car, or taxi — but summer entrance queues, parking limits, and tender schedules make independent visits riskier than organised tours for cruise passengers with fixed all-aboard deadlines.",
  },
  {
    question: "How much time do I need?",
    answer:
      "Four hours ashore suits village walking only. Five to six hours allows a condensed park loop. Eight hours supports a fuller Acadia experience with downtown time or whale watching — but not everything in one day.",
  },
  {
    question: "Should I book an excursion?",
    answer:
      "Strongly recommended for first-time visitors with five or more hours ashore. Organised tours bundle park entry, routing, and return-to-ship timing. Independent travel works for experienced visitors on longer port days who accept traffic risk.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Visiting Acadia National Park From A Cruise Ship — Bar Harbor Guide",
  description:
    "Can you visit Acadia National Park from a cruise ship? Distance, timing, best sights, independent vs organised tours, and return-to-ship advice for Bar Harbor passengers.",
  path,
});

export default function AcadiaFromCruiseShipPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Visiting Acadia National Park From A Cruise Ship",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Acadia From A Cruise Ship" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Acadia From A Cruise Ship" },
          ]}
        />
        <PageHero
          eyebrow="Authority guide"
          title="Visiting Acadia National Park From A Cruise Ship"
          subtitle="Everything cruise passengers need to know before planning a day in Acadia National Park."
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerSnapshot
            intro="Bar Harbor is the cruise gateway to Acadia — but tender time, park traffic, and your all-aboard deadline determine what is realistic."
            fields={{
              timeInPort: "6–9 hours typical; 4 hours is village-only",
              bestFor: "Park loop, Cadillac summit, coastal overlooks",
              activityLevel: "Easy to moderate — short walks at stops",
              familyFriendly: "Good — supervise near cliffs and surf",
              returnToShip: "High on organised tours; Moderate independent",
              popularTypes: "Coach loops, small vans, private drivers",
            }}
          />

          <GuideSection title="Can you visit Acadia National Park from a cruise ship?">
            <p>
              <strong>Yes.</strong> Bar Harbor on Mount Desert Island is the primary
              cruise port for Acadia National Park — the first national park east of
              the Mississippi and the reason many Maine &amp; New England itineraries
              include this stop. When your ship anchors in Frenchman Bay or docks at
              the town pier, you are minutes from park entrances, not hours.
            </p>
            <p>
              <strong>Distance:</strong> The Hulls Cove Visitor Center — the main
              gateway to Park Loop Road — sits roughly three miles northwest of
              downtown Bar Harbor. Cadillac Mountain summit road is about five miles
              from the harbour. Sand Beach, Thunder Hole, and Jordan Pond lie along
              the 27-mile Park Loop, typically 10–25 minutes by road from downtown
              depending on traffic and routing.
            </p>
            <p>
              <strong>Travel time:</strong> Allow 15–30 minutes each way between the
              cruise pier and major park highlights in summer. Peak-season vehicle
              queues at the Hulls Cove entrance can add another 15–45 minutes for
              independent arrivals without timed reservations.
            </p>
            <p>
              <strong>Port logistics:</strong> Many larger ships anchor in Frenchman
              Bay and tender passengers to the town pier — budget 20–45 minutes
              round-trip for tendering alone on busy days. Smaller vessels may dock
              at the harbourfront. Either way, you need transport beyond downtown to
              reach Acadia&apos;s signature overlooks; the park is not a comfortable
              walk from the tender landing.
            </p>
            <p>
              <strong>Why Bar Harbor is the gateway:</strong> Acadia protects most of
              Mount Desert Island&apos;s rugged coast. Bar Harbor grew as the island&apos;s
              resort hub facing Frenchman Bay, with direct road access to Park Loop
              Road, Cadillac Mountain, and coastal trailheads. No other cruise port on
              typical Canada &amp; New England routes sits this close to a major
              national park.
            </p>
            <p>
              For berth-specific detail, see our{" "}
              <Link href="/bar-harbor-cruise-port-guide" className="text-blue-800 hover:underline">
                Bar Harbor cruise port guide
              </Link>
              .
            </p>
          </GuideSection>

          <GuideSection title="How much time do you need?">
            <h3 className="text-lg font-semibold text-slate-900">4 hours ashore</h3>
            <p>
              <strong>Realistic expectation:</strong> Downtown Bar Harbor only — Shore
              Path, Main Street, harbour views from Agamont Park. Acadia driving tours
              are not realistic once tender time and return buffer are counted.
            </p>
            <p>
              Best for passengers who prefer a relaxed village stroll or have mobility
              constraints. See{" "}
              <Link href="/one-day-in-bar-harbor-from-a-cruise-ship" className="text-blue-800 hover:underline">
                one day in Bar Harbor
              </Link>{" "}
              for a sample timeline.
            </p>

            <h3 className="text-lg font-semibold text-slate-900 mt-6">6 hours ashore</h3>
            <p>
              <strong>Realistic expectation:</strong> A condensed Acadia experience —
              partial Park Loop with two to four major stops (Sand Beach, Thunder Hole,
              Jordan Pond, or a Cadillac summit visit if fog cooperates). Expect
              3.5–4.5 hours on an organised tour including transfers.
            </p>
            <p>
              This is the minimum most first-time visitors need for Acadia to feel
              worthwhile. Independent travellers with rental cars can match this if
              they clear the entrance efficiently and accept tighter margins.
            </p>

            <h3 className="text-lg font-semibold text-slate-900 mt-6">8 hours ashore</h3>
            <p>
              <strong>Realistic expectation:</strong> Fuller park loop coverage plus
              optional downtown lunch, or Cadillac combined with coastal stops. You
              might add whale watching only if you accept a rushed pace — most
              passengers choose one headline experience rather than stacking both.
            </p>
            <p>
              Eight hours allows photography stops at Otter Cliffs, extra time at
              Jordan Pond, and flexibility when fog delays summit plans. Still build
              45–60 minutes before all-aboard.
            </p>
          </GuideSection>

          <GuideSection title="Best places to visit">
            <p>
              These landmarks appear on most Acadia shore excursions and define what
              cruise passengers mean when they say they &quot;saw the park&quot;:
            </p>
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong>Cadillac Mountain</strong> — At 1,530 feet, the highest point
                on the North Atlantic seaboard. Panoramic views over Frenchman Bay,
                your cruise ship at anchor, and the Cranberry Isles when weather
                clears. See our{" "}
                <Link href="/cadillac-mountain-guide" className="text-blue-800 hover:underline">
                  Cadillac Mountain guide
                </Link>
                .
              </li>
              <li>
                <strong>Park Loop Road</strong> — The scenic drive linking coastal
                overlooks, forests, and carriage-road junctions. Organised tours follow
                key sections rather than the full 27 miles.
              </li>
              <li>
                <strong>Thunder Hole</strong> — A granite inlet where waves compress
                air in a cave, creating a boom at high tide. Timing matters — near low
                tide the effect is muted. Short walkways; exposed to spray.
              </li>
              <li>
                <strong>Jordan Pond</strong> — Glacial lake framed by the Bubbles
                peaks. Boardwalk sections and the historic Jordan Pond House area.
                Popular lunch stop when schedules allow.
              </li>
              <li>
                <strong>Sand Beach</strong> — A rare pocket beach between granite
                headlands. Cold water even in summer; stunning photos from the
                overlook above.
              </li>
              <li>
                <strong>Otter Cliffs</strong> — Sheer pink granite rising from the
                Atlantic. Dramatic coastal photography; stay behind guard rails.
              </li>
            </ul>
            <p>
              Deeper landmark context lives in our{" "}
              <Link href="/acadia-national-park-guide" className="text-blue-800 hover:underline">
                Acadia National Park guide
              </Link>
              .
            </p>
          </GuideSection>

          <GuideSection title="Independent or organised excursion?">
            <p>
              Cruise passengers face a genuine trade-off between flexibility and
              return-to-ship safety. Use this comparison when deciding:
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full min-w-[36rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Option</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Pros</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Cons</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-4 py-3 font-medium">Coach tour</td>
                    <td className="px-4 py-3">Park entry included; predictable routing; cruise-timed return</td>
                    <td className="px-4 py-3">Fixed stops; larger groups; less flexibility</td>
                    <td className="px-4 py-3">First visits; 5–8 hour port days</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Small group</td>
                    <td className="px-4 py-3">Fewer passengers; often better guide access; nimble routing</td>
                    <td className="px-4 py-3">Higher cost; still fixed departure times</td>
                    <td className="px-4 py-3">Photographers; couples wanting more attention</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Private tour</td>
                    <td className="px-4 py-3">Custom stops; direct pier pickup; pace control</td>
                    <td className="px-4 py-3">Premium pricing; availability limited on peak cruise days</td>
                    <td className="px-4 py-3">Families; mobility needs; special interests</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Independent</td>
                    <td className="px-4 py-3">Full schedule control; can combine village + park</td>
                    <td className="px-4 py-3">Entrance queues; parking; tender + traffic risk; you manage return</td>
                    <td className="px-4 py-3">Repeat visitors; 8+ hours; confident drivers</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Walking</td>
                    <td className="px-4 py-3">Free; highest return confidence; village charm</td>
                    <td className="px-4 py-3">Does not reach Acadia highlights from the pier</td>
                    <td className="px-4 py-3">4-hour calls; already toured Acadia</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </GuideSection>

          <GuideSection title="Best excursions for cruise passengers">
            <p>
              Match excursion style to your port hours rather than chasing every
              landmark:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>5–6 hours:</strong> Half-day Park Loop tour — Sand Beach,
                Thunder Hole, Jordan Pond, and a scenic overlook. Highest return
                confidence for first-time visitors.
              </li>
              <li>
                <strong>6–7 hours:</strong> Cadillac Mountain summit plus partial
                loop, or park loop with extended photo stops at Otter Cliffs.
              </li>
              <li>
                <strong>4–5 hours:</strong> Bar Harbor village tour — choose this
                only when Acadia is not feasible; do not expect park highlights.
              </li>
              <li>
                <strong>Wildlife alternative:</strong> Whale watching from
                Frenchman Bay suits guests who have already toured Acadia — not a
                substitute for first-time park visits on short calls.
              </li>
            </ul>
            <p>
              Compare ranked options in our{" "}
              <Link href="/best-bar-harbor-shore-excursions" className="text-blue-800 hover:underline">
                best Bar Harbor shore excursions
              </Link>{" "}
              guide, use the{" "}
              <Link href="/cruise-planner" className="text-blue-800 hover:underline">
                cruise planner
              </Link>{" "}
              to match hours ashore, or{" "}
              <Link href="/enquire" className="text-blue-800 hover:underline">
                enquire
              </Link>{" "}
              with your ship schedule for tailored suggestions.
            </p>
          </GuideSection>

          <ReturnToShipBlock
            confidence="Moderate"
            note="Acadia tours are reliable when booked through operators who guarantee cruise-ship return — but summer traffic on Route 3 and Park Loop Road, plus tender queues in Frenchman Bay, can consume your buffer. Independent drivers face the highest risk. Build 45–60 minutes before all-aboard even on organised tours."
          />

          <GuideSection title="Cruise passenger tips">
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong>Weather and layers:</strong> Coastal Maine changes fast.
                Harbour-level sunshine does not mean clear skies on Cadillac Mountain.
                Pack a windproof layer and light rain shell year-round.
              </li>
              <li>
                <strong>Walking shoes:</strong> Park stops involve uneven granite,
                boardwalks, and short trails. Sandals are inadequate for Thunder Hole
                and cliff overlooks.
              </li>
              <li>
                <strong>Photography:</strong> Morning often brings clearer summit
                views; afternoon fog is common in summer. Polarising filters help
                with ocean glare. Respect railings at Otter Cliffs and Sand Beach
                overlooks.
              </li>
              <li>
                <strong>National Park entrance:</strong> Organised tours typically
                include the Acadia entrance fee. Independent visitors need a vehicle
                pass or America the Beautiful pass at the gate. Peak season may
                require timed vehicle reservations for Cadillac summit access.
              </li>
              <li>
                <strong>Tender awareness:</strong> When your ship anchors, the
                last tender back is non-negotiable. Factor tender wait times into
                every plan — especially when independent tours run late.
              </li>
            </ul>
          </GuideSection>

          <FAQSection faqs={faqs} />
          <GuideRelatedLinks
            guides={[
              { label: "Acadia National Park guide", href: "/acadia-national-park-guide" },
              { label: "Cadillac Mountain guide", href: "/cadillac-mountain-guide" },
              {
                label: "Cadillac sunrise vs cruise visit",
                href: "/cadillac-mountain-sunrise-vs-cruise-visit",
              },
              { label: "Best Bar Harbor shore excursions", href: "/best-bar-harbor-shore-excursions" },
              { label: "Things to do from a cruise ship", href: "/things-to-do-in-bar-harbor-from-a-cruise-ship" },
            ]}
            excursions={[
              { label: "Acadia National Park tour", href: "/acadia-national-park-shore-excursion" },
              { label: "Cadillac Mountain tour", href: "/cadillac-mountain-shore-excursion" },
            ]}
          />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
