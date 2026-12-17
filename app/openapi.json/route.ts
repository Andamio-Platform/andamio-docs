// The gateway's public OpenAPI spec, served from this site so the API
// reference page loads it same-origin. Prerendered at build, so every image
// carries a copy, then regenerated at most once an hour. A failed refresh
// throws, and Next.js keeps serving the last good copy.
const SPEC_URL = "https://api.andamio.io/openapi/swagger.public.json";

export const revalidate = 3600;

export async function GET() {
  const res = await fetch(SPEC_URL, { next: { revalidate } });
  if (!res.ok) {
    throw new Error(`Fetching ${SPEC_URL} failed with HTTP ${res.status}`);
  }
  const spec: unknown = await res.json();
  if (typeof spec !== "object" || spec === null || !("paths" in spec)) {
    throw new Error(`${SPEC_URL} did not return an OpenAPI document`);
  }
  return Response.json(spec);
}
