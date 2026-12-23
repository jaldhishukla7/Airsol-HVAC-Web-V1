import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@content/projects";
import { DESIGN_SERVICE, SERVICES } from "@content/services";
import type { Faq } from "@content/types";
import { HvacIcon } from "@/components/icons/hvac-icons";
import { JsonLd } from "@/components/layout/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { ItemCard } from "@/components/sections/item-card";
import { Stagger, StaggerItem } from "@/components/sections/motion";
import { PageHeader } from "@/components/sections/page-header";
import { ProjectCard } from "@/components/sections/project-card";
import { QuoteCta } from "@/components/sections/quote-cta";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { hvacBusinessSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { LOCATIONS, SITE, mailto } from "@/lib/site";

export const metadata = pageMetadata({
  title: "HVAC Services in Ahmedabad | Airsol HVAC Industry",
  description:
    "HVAC design, installation, commissioning, ducting, ventilation, kitchen exhaust, cleanroom HVAC and maintenance in Ahmedabad by Airsol, an HVAC equipment manufacturer.",
  path: "/services",
});

const SERVICES_FAQS: Faq[] = [
  {
    q: "What HVAC services does Airsol offer in Ahmedabad?",
    a: "Airsol HVAC Industry provides HVAC system design and engineering, duct fabrication and installation, AHU installation and commissioning, commercial kitchen exhaust, cleanroom HVAC, industrial and basement ventilation, fire safety installation and AMC, and planned HVAC maintenance.",
  },
  {
    q: "Where is Airsol located in Ahmedabad?",
    a: "Our office and manufacturing facility are at Road B Line 5, Plot No. 38/3, Odhav Road, Odhav Industrial Estate, Ahmedabad, Gujarat 382415. From here, our engineering and site teams execute HVAC projects across Ahmedabad, Gujarat and other states in India.",
  },
  {
    q: "Do you handle HVAC maintenance for existing sites?",
    a: "Yes. We provide scheduled preventive maintenance, filter replacements, coil cleaning, kitchen exhaust servicing and airflow checks for systems we installed as well as existing third-party installations after an initial survey.",
  },
  {
    q: "How do I book an HVAC site visit or request a quote?",
    a: "Call +91 81418 48212 or +91 79905 44540, email sales@airsolhvac.com or airsolhvac@gmail.com, or submit your project details through our Request a Quote page to schedule an engineering review or site survey.",
  },
];

export default function ServicesPage() {
  const ahmedabadProjects = PROJECTS.filter((p) => p.location?.toLowerCase().includes("ahmedabad"));
  const primaryLocation = LOCATIONS[0];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Services", href: "/services" }]}
        title="HVAC Services in Ahmedabad"
        summary="Airsol HVAC Industry provides HVAC services in Ahmedabad from its base at Odhav Industrial Estate, backed by its own manufacturing facility. Services cover design, installation, commissioning, ducting, ventilation, kitchen exhaust, cleanroom HVAC, fire safety and maintenance."
      >
        <Button asChild size="lg">
          <Link href="/request-a-quote">Request a quote</Link>
        </Button>
        {SITE.phones.map((p) => (
          <Button key={p.tel} asChild size="lg" variant="ghostDark">
            <a href={`tel:${p.tel}`}>{p.display}</a>
          </Button>
        ))}
      </PageHeader>

      <section className="container-x py-16">
        <div className="flex flex-col gap-6 rounded-md border border-steel/30 bg-ice p-6 sm:flex-row sm:items-center sm:p-8 dark:border-cyan/25 dark:bg-navy-900">
          <span className="grid size-14 shrink-0 place-items-center rounded-md bg-navy text-cyan">
            <HvacIcon name="ruler" className="size-8" />
          </span>
          <div className="flex-1">
            <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">{DESIGN_SERVICE.name}</h2>
            <p className="mt-1 max-w-[70ch] text-graphite dark:text-slate-300">
              {DESIGN_SERVICE.summary} Every service below starts from load and airflow calculations before equipment
              fabrication or site installation begins.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/request-a-quote">Discuss a design</Link>
          </Button>
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <StaggerItem key={s.slug}>
              <ItemCard headingLevel="h2" href={`/services/${s.slug}`} icon={s.icon} title={s.short} summary={s.summary} />
            </StaggerItem>
          ))}
        </Stagger>

        {/* Odhav, Ahmedabad Base & Direct Contact */}
        <div className="mt-14 grid gap-6 rounded-xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] dark:border-line-dark dark:bg-navy-900">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy dark:text-white">
              Odhav, Ahmedabad engineering &amp; manufacturing base
            </h2>
            <p className="mt-2 max-w-[64ch] text-[15.5px] leading-relaxed text-graphite dark:text-slate-300">
              Our site teams work directly alongside our{" "}
              <Link href="/manufacturing-capacity" className="font-semibold text-steel underline dark:text-cyan">
                Ahmedabad manufacturing facility
              </Link>
              , delivering projects in Ahmedabad as well as across Gujarat and other states in India.
            </p>
            {primaryLocation ? (
              <address className="mt-4 flex items-start gap-2.5 text-[15px] text-graphite not-italic dark:text-slate-200">
                <MapPin className="mt-1 size-4 shrink-0 text-steel dark:text-cyan" strokeWidth={1.5} aria-hidden />
                <span>{primaryLocation.addressLines.join(", ")}</span>
              </address>
            ) : null}
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-ice p-5 text-sm dark:border-line-dark dark:bg-navy-950">
            <ul className="space-y-2.5">
              {SITE.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-steel dark:text-white dark:hover:text-cyan">
                    <Phone className="size-4 shrink-0 text-steel dark:text-cyan" strokeWidth={1.5} aria-hidden />
                    {p.display}
                  </a>
                </li>
              ))}
              {SITE.emails.map((email) => (
                <li key={email}>
                  <a href={mailto("HVAC service enquiry - Ahmedabad", email)} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-steel dark:text-white dark:hover:text-cyan">
                    <Mail className="size-4 shrink-0 text-steel dark:text-cyan" strokeWidth={1.5} aria-hidden />
                    {email}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="sm">
                <Link href="/request-a-quote">Request a quote</Link>
              </Button>
              {primaryLocation?.mapUrl ? (
                <Button asChild size="sm" variant="outline">
                  <a href={primaryLocation.mapUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="size-3.5" aria-hidden />
                    Google Maps
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Projects in the Ahmedabad area */}
        {ahmedabadProjects.length > 0 ? (
          <div className="mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl font-semibold text-navy dark:text-white">
                Projects in the Ahmedabad area
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/gujarat" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
                  HVAC in Gujarat &rarr;
                </Link>
                <Link href="/gujarat/gandhinagar" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
                  Gandhinagar &rarr;
                </Link>
                <Link href="/gujarat/vapi-ankleshwar" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
                  Vapi &amp; Ankleshwar &rarr;
                </Link>
                <Link href="/projects" className="link-underline text-sm font-semibold text-steel dark:text-cyan">
                  All Projects &rarr;
                </Link>
              </div>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ahmedabadProjects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-16 border-t border-line pt-12 dark:border-line-dark">
          <FaqSection faqs={SERVICES_FAQS} title="Frequently asked questions about HVAC services" />
        </div>
      </section>

      <QuoteCta />
      <JsonLd
        data={[
          hvacBusinessSchema(),
          webPageSchema({
            path: "/services",
            name: "HVAC Services in Ahmedabad | Airsol HVAC Industry",
            description:
              "HVAC design, installation, commissioning, ducting, ventilation, kitchen exhaust, cleanroom HVAC and maintenance in Ahmedabad by Airsol, an HVAC equipment manufacturer.",
          }),
          itemListSchema({
            name: "Airsol HVAC Services in Ahmedabad",
            items: SERVICES.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
          }),
        ]}
      />
    </>
  );
}
