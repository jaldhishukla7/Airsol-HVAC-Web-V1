import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES } from "@content/industries";
import { MANUFACTURING_SPACE } from "@content/manufacturing";
import { PageHeader } from "@/components/sections/page-header";
import { QuoteCta } from "@/components/sections/quote-cta";
import { pageMetadata } from "@/lib/metadata";
import { SITE, yearsInOperation } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Airsol HVAC Industry | HVAC Equipment Manufacturer",
  description:
    "Airsol HVAC Industry is an HVAC equipment and OEM manufacturer with its own space and machinery in Ahmedabad, plus HVAC installation and services.",
  path: "/about",
});

export default function AboutPage() {
  const years = yearsInOperation();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About", href: "/about" }]}
        title="We are HVAC equipment manufacturers"
        summary={`${SITE.name} (${years}+ years) operates its own manufacturing space and machinery in Ahmedabad for HVAC and OEM equipment production, plus installation, commissioning and maintenance services.`}
      />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-5 text-[16.5px] leading-[1.7] text-graphite">
          <h2 className="font-display text-3xl font-semibold text-navy">Who we are</h2>
          <p>
            {SITE.name} is an {SITE.positioning} based at {SITE.address.value.streetAddress},{" "}
            {SITE.address.value.addressLocality}, {SITE.address.value.addressRegion}. We manufacture HVAC ducting,
            Air Handling Units, commercial kitchen exhaust hoods, fresh air and exhaust ventilation systems, industrial
            ventilation equipment, sheet-metal components and HVAC accessories in our own facility.
          </p>
          <p>
            Alongside manufacturing, we also provide{" "}
            <Link href="/services" className="text-steel underline underline-offset-2">
              HVAC services in Ahmedabad
            </Link>{" "}
            and across India: engineering design, installation, ducting erection, commissioning and planned maintenance.
          </p>

          <h2 className="pt-4 font-display text-3xl font-semibold text-navy">Our space and machinery</h2>
          <p>
            At our {MANUFACTURING_SPACE}{" "}
            <Link href="/manufacturing-capacity" className="text-steel underline underline-offset-2">
              manufacturing facility in Ahmedabad
            </Link>
            , we operate sheet-metal cutting and processing equipment (1.5 kW CNC laser cutting, shearing, power
            press/bending, drilling and grinding), HVAC duct manufacturing machinery (5 ft duct grooving, lock-forming,
            Pittsburgh lock-forming and TDF flange forming), and MIG, TIG, laser and spot welding equipment.
          </p>

          <h2 className="pt-4 font-display text-3xl font-semibold text-navy">Manufacturing approach and quality</h2>
          <p>
            Every product goes through a controlled manufacturing sequence: material selection and inspection,
            sheet-metal cutting and processing, component forming and fabrication, welding and assembly, dimensional and
            workmanship checks, and final inspection before dispatch. For installation projects, our site teams install,
            balance and hand over measured airflow readings.
          </p>

          <p>
            Read more on our{" "}
            <Link href="/manufacturing-capacity" className="font-medium text-steel underline underline-offset-2">
              OEM &amp; Manufacturing Capacity
            </Link>{" "}
            page.
          </p>

          <h2 id="certifications" className="pt-4 font-display text-3xl font-semibold text-navy">
            Certifications &amp; industry membership
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SITE.certifications.details.map((cert) => (
              <div key={cert.certificateNumber} className="rounded-lg border border-line bg-ice p-5 text-sm">
                <p className="font-display text-lg font-bold text-navy">{cert.name}</p>
                <p className="mt-1 font-mono text-xs font-semibold text-steel">
                  Certificate No.: {cert.certificateNumber}
                </p>
                <p className="mt-2 text-graphite">Issued by: {cert.issuingBody}</p>
                {"accreditation" in cert ? (
                  <p className="mt-1 text-graphite">
                    Accreditation: {cert.accreditation} · Valid: {cert.initialRegistration} to {cert.validUntil}
                  </p>
                ) : (
                  <p className="mt-1 text-graphite">
                    Udyam: {cert.udyamNumber} · Issued: {cert.issuedOn} ({cert.validity})
                  </p>
                )}
              </div>
            ))}
          </div>
          <p>
            <strong>Industry Membership:</strong> {SITE.memberships[0].label}.
          </p>

          <h2 className="pt-4 font-display text-3xl font-semibold text-navy">Who we work for</h2>
          <p>
            Our clients include{" "}
            {INDUSTRIES.map((i, idx) => (
              <span key={i.slug}>
                <Link href={`/industries/${i.slug}`} className="text-steel underline underline-offset-2">
                  {i.name.toLowerCase()}
                </Link>
                {idx < INDUSTRIES.length - 2 ? ", " : idx === INDUSTRIES.length - 2 ? " and " : ""}
              </span>
            ))}
            . We execute projects across India and supply custom-manufactured HVAC equipment for buyers in the UAE,
            the USA and other international markets; see{" "}
            <Link href="/international" className="text-steel underline underline-offset-2">
              how we work internationally
            </Link>
            .
          </p>
        </div>
        <aside className="space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line">
            <Image
              src="/images/work/site-6.webp"
              alt="Plant room with an air handling unit and chilled-water piping"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          </div>
          <dl className="divide-y divide-line rounded-md border border-line text-sm">
            {[
              ["Company", SITE.name],
              ["Facility space", MANUFACTURING_SPACE],
              ["Certifications", "ISO 9001:2015, MSME ZED Bronze"],
              ["Membership", "Member of ISHRAE"],
              ["Head office", "Gujarat, India"],
              ["Since", String(SITE.foundedYear.value)],
              ["Markets", SITE.markets.join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-3">
                <dt className="font-medium text-navy">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <QuoteCta />
    </>
  );
}
