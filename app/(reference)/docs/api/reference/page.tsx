import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/app/layout.config";
import { ApiReference } from "@/components/api-reference";

// Outside app/docs, so the page spans the full width instead of sitting in the
// docs sidebar next to Scalar's own navigation.
export const metadata: Metadata = {
  title: "API reference",
  description: "Every Andamio API endpoint, with request and response schemas.",
};

export default function Page() {
  return (
    <HomeLayout {...baseOptions}>
      <div className="border-b border-fd-border px-4 py-2 text-sm">
        <Link
          href="/docs/api"
          className="inline-flex items-center gap-1 text-fd-muted-foreground hover:text-fd-foreground"
        >
          <ArrowLeft className="size-4" />
          Andamio API docs
        </Link>
      </div>
      <ApiReference />
    </HomeLayout>
  );
}
