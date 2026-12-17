import type { MetadataRoute } from "next";
import { source } from "@/lib/source";
import { SITE_URL } from "@/lib/site";

// Every public docs page comes from the Fumadocs source, so a new MDX page is
// listed without touching this file. The API reference page is a route of its
// own, outside the source, so it is added here. API routes stay out. `/`
// redirects to /docs, so it is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...source.getPages().map((page) => ({ url: `${SITE_URL}${page.url}` })),
    { url: `${SITE_URL}/docs/api/reference` },
  ];
}
