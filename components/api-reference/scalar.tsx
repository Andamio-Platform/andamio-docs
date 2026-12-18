"use client";

import { ApiReferenceReact } from "@scalar/api-reference-react";
import "@scalar/api-reference-react/style.css";
import { useTheme } from "next-themes";

// The spec has no host, so the servers "Try it" sends requests to are set
// here; the first is the default. The site's theme drives light and dark, and
// the page uses the site's fonts rather than loading Scalar's from its CDN.
// Scalar's "Ask AI" agent is off: it would send readers' questions to Scalar's
// hosted service.
export default function Scalar() {
  const { resolvedTheme } = useTheme();
  return (
    <ApiReferenceReact
      configuration={{
        url: "/openapi.json",
        servers: [
          { url: "https://api.andamio.io/api", description: "Mainnet" },
          { url: "https://preprod.api.andamio.io/api", description: "Preprod" },
        ],
        forceDarkModeState: resolvedTheme === "dark" ? "dark" : "light",
        hideDarkModeToggle: true,
        withDefaultFonts: false,
        agent: { disabled: true },
      }}
    />
  );
}
