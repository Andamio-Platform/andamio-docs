// The URL of every docs page, read at build time from two places: the MDX
// pages in content/docs, mapped the way Fumadocs maps them (a `(group)` folder
// is dropped from the URL and `index.mdx` serves its folder), and the app
// routes under /docs in app/. The middleware answers 404 for any other /docs
// path before Next.js renders it. The docs page compares this list with what
// is actually served in generateStaticParams, so a drift either way fails the
// build.
import fs from "node:fs";
import path from "node:path";

const isGroup = (segment) => /^\(.+\)$/.test(segment);

// App routes under /docs that are not the Fumadocs catch-all, e.g. the API
// reference page. Read from app/ so a new route is never answered with 404.
export function appDocsRoutes(dir = "app", segments = []) {
  const urls = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith("[") && !entry.name.startsWith("_")) {
        urls.push(...appDocsRoutes(full, isGroup(entry.name) ? segments : [...segments, entry.name]));
      }
    } else if (/^(page|route)\.(tsx?|jsx?)$/.test(entry.name) && segments[0] === "docs") {
      urls.push(`/${segments.join("/")}`);
    }
  }
  return urls;
}

export function docsRoutes(root = path.join("content", "docs")) {
  const urls = appDocsRoutes();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".mdx")) {
        const segments = path
          .relative(root, full)
          .slice(0, -".mdx".length)
          .split(path.sep)
          .filter((s) => !isGroup(s));
        if (segments.at(-1) === "index") segments.pop();
        urls.push(["/docs", ...segments].join("/"));
      }
    }
  };
  walk(root);
  return urls.sort();
}
