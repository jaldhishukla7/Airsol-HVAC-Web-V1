import { Check } from "lucide-react";
import Link from "next/link";
import {
  INSTALLED_MACHINERY,
  MANUFACTURING_APPROACH,
  MANUFACTURING_CAPABILITIES,
  MANUFACTURING_SPACE,
} from "@content/manufacturing";
import type { Faq } from "@content/types";
import { JsonLd } from "@/components/layout/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { Gallery, type GalleryImage } from "@/components/sections/gallery";
import { PageHeader } from "@/components/sections/page-header";
import { QuoteCta } from "@/components/sections/quote-cta";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { webPageSchema } from "@/lib/schema";
import { SITE, mailto } from "@/lib/site";

export const metadata = pageMetadata({
  title: "OEM & HVAC Manufacturing Capacity in Ahmedabad | Airsol",
  description:
    "Airsol's 22,000+ sq. ft. OEM and HVAC manufacturing facility in Ahmedabad: CNC laser cutting, duct forming, TDF flange, MIG, TIG, laser and spot welding machinery.",
  path: "/manufacturing-capacity",
});

/** Add real photos of our space, machines, fabrication, inspection, finished equipment and dispatch once supplied. */
const CAPACITY_PHOTOS: GalleryImage[] = [];

const CAPACITY_FAQS: Faq[] = [
  {
    q: "How large is Airsol's manufacturing facility in Ahmedabad?",
    a: `Airsol HVAC Industry operates from a ${MANUFACTURING_SPACE} manufacturing facility at Odhav Industrial Estate, Ahmedabad, Gujarat, dedicated to sheet-metal processing, HVAC duct fabrication, AHU assembly and welding.`,
  },
  {
    q: "What sheet-metal and duct fabrication machinery does Airsol operate?",
    a: "We operate a 1.5 kW CNC laser cutting machine, sheet-metal shearing machine, power press / bending machine, drilling machine, grinding and cutting machines, 5 ft duct grooving machine, duct lock-forming machine, Pittsburgh lock-forming machine, TDF flange machine, foot-operated spot welding, MIG welding, TIG welding, laser welding and additional spot-welding equipment.",
  },
  {
    q: "What HVAC products are manufactured in Airsol's facility?",
    a: "Our capabilities cover HVAC duct manufacturing and fabrication, Air Handling Unit (AHU) fabrication, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial ventilation equipment, sheet-metal components and customized fabrication, and HVAC accessories and supporting structures.",
  },
  {
    q: "How does Airsol check quality before dispatch?",
    a: "Every order follows a six-step sequence: material selection and inspection, sheet-metal cutting and processing, component forming and fabrication, welding and assembly, dimensional and workmanship checks, and final inspection before dispatch.",
  },
];

export default function ManufacturingCapacityPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "OEM & Manufacturing", href: "/manufacturing-capacity" }]}
        title="OEM & HVAC Manufacturing Capacity"
        summary="Advanced Manufacturing. Precision Engineering. Reliable HVAC Solutions."
        icon="factory"
      >
        <Button asChild size="lg">
          <Link href="/request-a-quote">Request a Quote</Link>
        </Button>
        <Button asChild size="lg" variant="ghostDark">
          <Link href="/products">Explore Products</Link>
        </Button>
      </PageHeader>

      <div className="container-x space-y-16 py-14">
        <section className="max-w-[74ch] space-y-4 text-[16.5px] leading-[1.7] text-graphite dark:text-slate-300">
          <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">
            Advanced Manufacturing. Precision Engineering. Reliable HVAC Solutions.
          </h2>
          <p>At Airsol HVAC Industry, we believe that quality HVAC solutions begin with quality manufacturing.</p>
          <p>
            Our {MANUFACTURING_SPACE} manufacturing facility in Ahmedabad, Gujarat, is equipped with sheet-metal
            processing, duct fabrication, welding and assembly machinery to support a wide range of HVAC manufacturing
            and industrial fabrication requirements.
          </p>
          <p>
            With in-house manufacturing capabilities, we focus on precision, product quality, customized fabrication and
            dependable project execution—supporting both Airsol-branded equipment and OEM manufacturing against
            customer drawings and specifications.
          </p>
        </section>

        <section aria-labelledby="capabilities-title">
          <h2 id="capabilities-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
            Our Manufacturing Capabilities
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MANUFACTURING_CAPABILITIES.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-[15.5px] text-graphite dark:border-line-dark dark:bg-navy-900 dark:text-slate-200"
              >
                <Check className="mt-1 size-4 shrink-0 text-cyan-ink dark:text-cyan" strokeWidth={2} aria-hidden />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="machinery-title">
          <h2 id="machinery-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
            Our Installed Machinery
          </h2>
          <p className="mt-2 max-w-[68ch] text-[15.5px] text-graphite dark:text-slate-300">
            Sheet-metal cutting, duct forming and welding equipment installed at our facility in Ahmedabad, Gujarat.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {INSTALLED_MACHINERY.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-line bg-white p-6 dark:border-line-dark dark:bg-navy-900"
              >
                <h3 className="font-display text-xl font-bold text-navy dark:text-white">{group.category}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-graphite dark:text-slate-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-ink dark:bg-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="approach-title">
          <h2 id="approach-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
            Our Manufacturing Approach
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MANUFACTURING_APPROACH.map((step, i) => (
              <li
                key={step}
                className="rounded-xl border border-line bg-ice p-5 dark:border-line-dark dark:bg-navy-900"
              >
                <span className="font-mono text-sm font-bold text-cyan-ink dark:text-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display text-lg font-semibold text-navy dark:text-white">
                  {i + 1}. {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="quality-title"
          className="grid gap-8 rounded-xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] dark:border-line-dark dark:bg-navy-900"
        >
          <div className="space-y-4 text-[16px] leading-[1.7] text-graphite dark:text-slate-300">
            <h2 id="quality-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Quality &amp; Commitment
            </h2>
            <p>
              At Airsol HVAC Industry, our objective is to deliver products that meet project requirements through
              controlled manufacturing processes, skilled workmanship and attention to detail.
            </p>
            <p>
              We continuously focus on improving our manufacturing capabilities to serve commercial, industrial and HVAC
              project requirements.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-ice p-6 text-sm dark:border-line-dark dark:bg-navy-950">
            <p className="font-display text-xl font-bold text-navy dark:text-white">{SITE.name}</p>
            <p className="mt-1 font-medium text-steel dark:text-cyan">{SITE.tagline}</p>
            <p className="mt-4 text-graphite dark:text-slate-300">
              <strong className="text-navy dark:text-white">Manufacturing space:</strong> {MANUFACTURING_SPACE}
            </p>
            <p className="mt-2 text-graphite dark:text-slate-300">
              {SITE.address.value.streetAddress}, {SITE.address.value.addressLocality},{" "}
              {SITE.address.value.addressRegion} {SITE.address.value.postalCode}, India
            </p>
            <p className="mt-3">
              Website:{" "}
              <Link href="/" className="font-semibold text-steel underline dark:text-cyan">
                {SITE.url}
              </Link>
            </p>
            <div className="mt-2 space-y-1">
              <p>Email:</p>
              {SITE.emails.map((email) => (
                <p key={email}>
                  <a href={mailto("Manufacturing capacity enquiry", email)} className="font-semibold text-steel underline dark:text-cyan">
                    {email}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="certifications-title" id="certifications" className="space-y-6">
          <div>
            <h2 id="certifications-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Quality Certifications &amp; Industry Membership
            </h2>
            <p className="mt-2 max-w-[68ch] text-[15.5px] leading-relaxed text-graphite dark:text-slate-300">
              Verified management system and MSME certifications supporting our manufacturing and project operations.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {SITE.certifications.details.map((cert) => (
              <div
                key={cert.certificateNumber}
                className="rounded-xl border border-line bg-white p-6 text-sm dark:border-line-dark dark:bg-navy-900"
              >
                <p className="font-mono text-xs font-semibold text-steel dark:text-cyan">
                  CERT NO. {cert.certificateNumber}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-navy dark:text-white">{cert.name}</h3>
                <p className="mt-2 text-graphite dark:text-slate-300">Issued by: {cert.issuingBody}</p>
                {"accreditation" in cert ? (
                  <>
                    <p className="mt-1 text-graphite dark:text-slate-300">Accreditation: {cert.accreditation}</p>
                    <p className="mt-1 text-graphite dark:text-slate-300">
                      Validity: {cert.initialRegistration} to {cert.validUntil}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-graphite dark:text-slate-300">Udyam: {cert.udyamNumber}</p>
                    <p className="mt-1 text-graphite dark:text-slate-300">
                      Issued: {cert.issuedOn} ({cert.validity})
                    </p>
                  </>
                )}
              </div>
            ))}
            <div className="rounded-xl border border-line bg-white p-6 text-sm dark:border-line-dark dark:bg-navy-900">
              <p className="font-mono text-xs font-semibold text-steel dark:text-cyan">INDUSTRY MEMBERSHIP</p>
              <h3 className="mt-2 font-display text-lg font-bold text-navy dark:text-white">Member of ISHRAE</h3>
              <p className="mt-2 text-graphite dark:text-slate-300">
                {SITE.memberships[0].label}.
              </p>
            </div>
          </div>
        </section>

        {CAPACITY_PHOTOS.length > 0 ? (
          <section aria-labelledby="capacity-gallery-title">
            <h2 id="capacity-gallery-title" className="font-display text-3xl font-semibold text-navy dark:text-white">
              Manufacturing Facility Gallery
            </h2>
            <Gallery images={CAPACITY_PHOTOS} className="mt-6" />
          </section>
        ) : null}

        <div className="border-t border-line pt-12 dark:border-line-dark">
          <FaqSection faqs={CAPACITY_FAQS} title="Manufacturing capacity questions" />
        </div>
      </div>

      <QuoteCta
        title="Share your fabrication drawings or equipment requirements"
        body="Send room sizes, duct layouts, airflow or component specifications. Our Ahmedabad manufacturing and engineering team will review and respond."
      />
      <JsonLd
        data={webPageSchema({
          path: "/manufacturing-capacity",
          name: "OEM & HVAC Manufacturing Capacity in Ahmedabad | Airsol",
          description:
            "Airsol's 22,000+ sq. ft. OEM and HVAC manufacturing capacity in Ahmedabad: CNC laser cutting, duct forming, TDF flange, MIG, TIG, laser and spot welding machinery.",
        })}
      />
    </>
  );
}
