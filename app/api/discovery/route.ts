import { getDiscoveryCatalog } from "@/lib/data/discovery";

// No filters, identifiers or session data. The same approved projection powers /search.
export async function GET() {
  const { local, businesses } = await getDiscoveryCatalog();
  return Response.json(local ? [] : businesses, { headers: { "Cache-Control": "no-store" } });
}
