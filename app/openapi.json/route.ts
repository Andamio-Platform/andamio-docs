// The gateway's public OpenAPI spec, served from this site so the API
// reference page loads it same-origin. Prerendered at build, so every image
// carries a copy, then regenerated in the background once it is an hour old.
// A new instance answers its first request with the copy from the image and
// refreshes after it. A failed refresh throws: Next.js keeps serving the last
// good copy and retries every 30 seconds, logging each failure, until the
// gateway answers again.
const SPEC_URL = "https://api.andamio.io/openapi/swagger.public.json";

export const revalidate = 3600;

// Set here, Next.js keeps it instead of its default `s-maxage` only, so
// browsers cache the spec too.
const CACHE_CONTROL = "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400";

export async function GET() {
  const res = await fetch(SPEC_URL, {
    next: { revalidate },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Fetching ${SPEC_URL} failed with HTTP ${res.status}`);
  }
  const spec: unknown = await res.json();
  if (typeof spec !== "object" || spec === null || !("paths" in spec)) {
    throw new Error(`${SPEC_URL} did not return an OpenAPI document`);
  }
  return Response.json(spec, { headers: { "Cache-Control": CACHE_CONTROL } });
}
