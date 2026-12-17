import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Every docs URL comes from the build-time route list (lib/docs-routes.mjs):
// the MDX pages and the app routes under /docs, such as the API reference. A
// new page is listed without touching this file. `/` redirects to /docs, so it
// is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = JSON.parse(process.env.DOCS_ROUTES ?? "[]") as string[];
  return routes.map((route) => ({ url: `${SITE_URL}${route}` }));
}
