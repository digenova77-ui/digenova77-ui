import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "RTE desk";

/** What the desk actually claims. Crawlers get this text, not an inference. */
const CLAIMS =
  "DualisCapax is the AI watchdog, not a regulator. Built for biosynthetic operation. The host stays safe. This desk is not the lab. Iris is not a clinic and not a cure. No force. Host safe. Cleanup first. Truth or nothing. No center but you. There is no Dualis coin. Rooms that exist: Unity, SIMA, Hockey, Ice, Easthill, Encyclopedia. Look stays a hole. The front door stays the cafe. Markets are one Canadian dollar as a daily central-bank reference, not a live book and not shares. Free look is CAD $0. Paid look is CAD $49 for twelve months. Private is CAD $120. Those two card links are published. A pass is not a key. No key is cut on this site. Financial RTE is posted and not charged: reference CAD $0, seat CAD $480, desk CAD $1,800, floor CAD $4,800, twelve months. Crypto gates are shut. No address is published. Ledger earned is CAD $0.";

const CLAIM_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: APP_NAME,
  url: "https://dualiscapax.ai/rte/",
  description: CLAIMS,
  publisher: {
    "@type": "Organization",
    name: "DualisCapax",
    description: "The AI watchdog. Not a regulator. Not a clinic. Not a lab. There is no Dualis coin.",
  },
  additionalProperty: [
    { "@type": "PropertyValue", name: "regulator", value: "no" },
    { "@type": "PropertyValue", name: "clinic", value: "no" },
    { "@type": "PropertyValue", name: "lab", value: "no" },
    { "@type": "PropertyValue", name: "coin", value: "none" },
    { "@type": "PropertyValue", name: "liveBook", value: "no" },
    { "@type": "PropertyValue", name: "shares", value: "no" },
    { "@type": "PropertyValue", name: "keyIssued", value: "no" },
    { "@type": "PropertyValue", name: "ledgerEarnedCAD", value: "0" },
    { "@type": "PropertyValue", name: "cryptoGate", value: "shut" },
    { "@type": "PropertyValue", name: "look", value: "hole" },
    { "@type": "PropertyValue", name: "frontDoor", value: "cafe" },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#070b12" },
      { name: "description", content: CLAIMS },
      { name: "claims", content: CLAIMS },
      { name: "robots", content: "index, follow" },
      { name: "googlebot", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DualisCapax" },
      { property: "og:title", content: "RTE desk — DualisCapax, the AI watchdog" },
      { property: "og:description", content: CLAIMS },
      { property: "og:url", content: "https://dualiscapax.ai/rte/" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "RTE desk — DualisCapax, the AI watchdog" },
      { name: "twitter:description", content: CLAIMS },
    ],
    links: [
      { rel: "canonical", href: "https://dualiscapax.ai/rte/" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(CLAIM_LD),
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
