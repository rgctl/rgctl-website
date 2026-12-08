import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // localhost is allowed by default. 127.0.0.1 is not, and a blocked dev
  // websocket leaves the page as static HTML: clicks never hydrate.
  allowedDevOrigins: ["127.0.0.1"],
};

export default withNextIntl(nextConfig);
