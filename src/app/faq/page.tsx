import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerCallout } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/faq";

const faqs = [
  {
    question: "Can I visit Acadia National Park from a cruise ship?",
    answer:
      "Yes — Bar Harbor is the primary cruise gateway to Acadia. Most passengers need at least five to six hours ashore for a meaningful park visit. See our Acadia from a cruise ship guide for detail.",
  },
  {
    question: "Where do cruise ships dock in Bar Harbor?",
    answer:
      "Many ships anchor in Frenchman Bay and tender passengers to the town pier. Some smaller vessels may dock at the harbourfront — see our Bar Harbor cruise port guide.",
  },
  {
    question: "How far is Acadia from the cruise pier?",
    answer:
      "The park entrance at Hulls Cove is roughly three miles from downtown. Park Loop highlights are 10–20 minutes by road depending on traffic.",
  },
  {
    question: "What is the must-do excursion in Bar Harbor?",
    answer:
      "Most first-time visitors choose an Acadia National Park loop tour. Cadillac Mountain summit tours and whale watching are strong alternatives.",
  },
  {
    question: "Do I need a park entrance pass?",
    answer:
      "Organised tours typically include park entry. Independent visitors need an Acadia pass or America the Beautiful pass at vehicle entrances.",
  },
  {
    question: "How do I enquire about excursions?",
    answer:
      "Use our enquiry form with ship name, port date, hours ashore, and interests. We respond with options matched to your schedule.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Bar Harbor Shore Excursions FAQ",
  description:
    "Frequently asked questions about Bar Harbor shore excursions, Acadia National Park timing, tender logistics, and return-to-ship planning.",
  path,
});

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Bar Harbor Shore Excursions FAQ",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "FAQ" }]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
        <PageHero
          eyebrow="Common questions"
          title="Bar Harbor shore excursions FAQ"
          subtitle="Port logistics, Acadia planning, and return-to-ship advice for Maine & New England cruise passengers."
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout />

          <GuideSection title="Quick links">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <Link href="/bar-harbor-cruise-port-guide" className="text-blue-800 underline">
                  Bar Harbor cruise port guide
                </Link>
              </li>
              <li>
                <Link href="/acadia-national-park-from-a-cruise-ship" className="text-blue-800 underline">
                  Acadia from a cruise ship
                </Link>
              </li>
              <li>
                <Link href="/best-bar-harbor-shore-excursions" className="text-blue-800 underline">
                  Best shore excursions
                </Link>
              </li>
              <li>
                <Link href="/cruise-planner" className="text-blue-800 underline">
                  Cruise planner
                </Link>
              </li>
              <li>
                <Link href="/enquire" className="text-blue-800 underline">
                  Book or enquire
                </Link>
              </li>
            </ul>
          </GuideSection>

          <FAQSection faqs={faqs} title="All questions" />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
