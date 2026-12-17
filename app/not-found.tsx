import { HomeLayout } from "fumadocs-ui/layouts/home";
import Link from "next/link";
import { baseOptions } from "./layout.config";

// The one 404 page of the site. It is prebuilt, and the middleware answers
// every unknown /docs path with it.
export default function NotFound() {
  return (
    <HomeLayout {...baseOptions}>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="text-fd-muted-foreground">
          This page doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/docs"
          className="rounded-md bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground"
        >
          Go to the docs
        </Link>
      </main>
    </HomeLayout>
  );
}
