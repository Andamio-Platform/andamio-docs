"use client";

import dynamic from "next/dynamic";

// Scalar renders in the browser only, so the server never loads its bundle.
export const ApiReference = dynamic(() => import("./scalar"), {
  ssr: false,
  loading: () => (
    <p className="p-6 text-sm text-fd-muted-foreground">Loading the API reference…</p>
  ),
});
