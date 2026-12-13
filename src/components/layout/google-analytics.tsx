"use client";

import Script from "next/script";
import { useEffect } from "react";
import { getGaId, trackEvent } from "@/lib/analytics";

/**
 * Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is configured, and
 * tracks outbound phone, email and WhatsApp clicks.
 */
export function GoogleAnalytics() {
  const gaId = getGaId();

  useEffect(() => {
    if (!gaId) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone_number: href.slice(4),
          link_location: window.location.pathname,
        });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", {
          email_address: href.slice(7).split("?")[0],
          link_location: window.location.pathname,
        });
      } else if (href.includes("wa.me/")) {
        trackEvent("whatsapp_click", {
          whatsapp_url: href.split("?")[0],
          link_location: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [gaId]);

  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
