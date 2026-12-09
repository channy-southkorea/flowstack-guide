import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

type AffiliateFile = {
  programs: Record<string, { name: string; url: string; status: string; cta: string }>;
};

const affiliates = JSON.parse(
  readFileSync(new URL("./src/data/affiliates.json", import.meta.url), "utf8"),
) as AffiliateFile;

// Every /go/<key> link in the site resolves through here, so swapping an
// affiliate URL in src/data/affiliates.json updates every CTA at once.
const goRedirects = Object.keys(affiliates.programs).map((key) => ({
  source: `/go/${key}`,
  destination: affiliates.programs[key].url,
  permanent: false,
}));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return goRedirects;
  },
};

export default nextConfig;
