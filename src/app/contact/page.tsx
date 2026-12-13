import { Clock, MessageCircle } from "lucide-react";
import { LazyQuoteForm } from "@/components/forms/lazy-quote-form";
import { LocationsSection } from "@/components/sections/locations-section";
import { PageHeader } from "@/components/sections/page-header";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { SITE, whatsappUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Airsol HVAC Industry | Airsol",
  description: `Contact Airsol HVAC Industry: ${SITE.phones.map((p) => p.display).join(", ")}, ${SITE.emails.join(", ")}. Office location and map.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact", href: "/contact" }]}
        title="Contact Airsol"
        summary="Call either number, message us on WhatsApp, email our sales team, or send the form and we will come back to you."
      >
        {SITE.phones.map((p) => (
          <Button key={p.tel} asChild size="lg" variant="ghostDark">
            <a href={`tel:${p.tel}`}>{p.display}</a>
          </Button>
        ))}
        {SITE.phones.map((p) => (
          <Button key={p.whatsapp} asChild size="lg">
            <a href={whatsappUrl(undefined, p.whatsapp)} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden strokeWidth={1.5} />
              WhatsApp {p.display}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        ))}
        <Button asChild size="lg" variant="ghostDark">
          <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            Instagram {SITE.instagram.handle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Button>
      </PageHeader>

      <LocationsSection />

      <section aria-labelledby="message-title" className="blueprint border-t border-line bg-ice">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="message-title" className="font-display text-4xl font-semibold">
              Send a message
            </h2>
            <p className="mt-3 max-w-[46ch] text-graphite">
              Tell us what you need. If you have drawings or specifications, mention them and we will ask for them by
              email.
            </p>
            <div className="mt-6 flex items-start gap-2 text-sm text-muted">
              <Clock className="mt-1 size-4 shrink-0 text-steel" strokeWidth={1.5} aria-hidden />
              <p className="whitespace-pre-line">
                {SITE.hours.value.replace(". Sunday", ".\nSunday")}
              </p>
            </div>
          </div>
          <div className="relative rounded-xl border border-line bg-white p-5 sm:p-8">
            <LazyQuoteForm defaultProjectType="other" />
          </div>
        </div>
      </section>
    </>
  );
}
