import Script from "next/script";

const DEFAULT_UMAMI_WEBSITE_ID = "ebbf1b29-17ac-41b2-aef9-d160b899b38f";
const DEFAULT_UMAMI_DOMAINS = "rgctl.io,www.rgctl.io";

/**
 * Umami pageview analytics.
 *
 * Umami is cookieless and does not use persistent identifiers, so it does not
 * require a cookie-consent banner. Keep the website ID in the public build env;
 * the tracking script only loads when that ID is present.
 */
export function Analytics() {
  const websiteId =
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim() || DEFAULT_UMAMI_WEBSITE_ID;
  const src =
    process.env.NEXT_PUBLIC_UMAMI_SRC?.trim() ||
    "https://cloud.umami.is/script.js";
  const domains =
    process.env.NEXT_PUBLIC_UMAMI_DOMAINS?.trim() || DEFAULT_UMAMI_DOMAINS;

  if (!websiteId) return null;

  return (
    <Script
      id="umami-analytics"
      defer
      src={src}
      data-website-id={websiteId}
      data-domains={domains || undefined}
      data-do-not-track="true"
      strategy="afterInteractive"
    />
  );
}
