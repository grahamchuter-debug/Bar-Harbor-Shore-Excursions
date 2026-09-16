import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ExcursionLinks } from "@/components/ExcursionLinks";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

const path = "/enquire";

export const metadata: Metadata = pageMetadata({
  title: "Enquire — Bar Harbor Shore Excursions, Maine",
  description:
    "Enquiry only — email hello@barharborshoreexcursions.com about Acadia, Cadillac Mountain, or whale watching for your Bar Harbor cruise day. No online checkout.",
  path,
});

export default function EnquirePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Enquire About Bar Harbor Shore Excursions",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Enquire" }]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Enquire" }]} />
        <PageHero
          eyebrow="Enquiry only · no checkout"
          title="Enquire about Bar Harbor shore excursions"
          subtitle="No online checkout — email us with your ship, port date, and hours ashore. We help you choose Acadia or harbour options with realistic return timing."
        />

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <p className="text-sm text-slate-700">
            Prefer to email directly?{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Bar Harbor shore excursion enquiry")}`}
              className="font-semibold text-blue-800 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <EnquiryForm />
          </div>
          <div>
            <ExcursionLinks />
          </div>
        </div>
        <div className="mt-10">
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
