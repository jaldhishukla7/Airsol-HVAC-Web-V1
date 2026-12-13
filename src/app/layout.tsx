import type { Metadata, Viewport } from "next";
import { barlow, inter } from "@/app/fonts";
import { FloatingContact } from "@/components/layout/floating-contact";
import { Footer } from "@/components/layout/footer";
import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { Header } from "@/components/layout/header";
import { SpotlightEffect } from "@/components/layout/spotlight-effect";
import { WebMcpTools } from "@/components/layout/webmcp-tools";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "HVAC Equipment Manufacturer in Ahmedabad | Airsol",
    template: "%s | Airsol",
  },
  description:
    "We manufacture HVAC ducting, AHUs, kitchen exhaust hoods, ventilation equipment and sheet-metal components at our own facility in Ahmedabad.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: { siteName: SITE.name, locale: "en_IN", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${barlow.variable} ${inter.variable}`}>
      <head>
        <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown version" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs site index" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("airsol-theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <SpotlightEffect />
        <WebMcpTools />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
