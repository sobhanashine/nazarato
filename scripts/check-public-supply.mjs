import assert from "node:assert/strict";
import { createClient } from "@supabase/supabase-js";

// Run outside CI with the release's server-only environment. HEAD counts only.
// Never put private operational counts into the public build or repository.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
assert.ok(url && key, "The existing Supabase URL and service role are required");
const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }).schema("public");
const totals = {};
const head = { count: "exact", head: true };
async function count(label, query) {
  const result = await query;
  assert.ok(!result.error && Number.isSafeInteger(result.count), label + " unavailable: " + (result.error?.code || result.status));
  totals[label] = result.count;
}
await count("approvedSources", db.from("business_sources").select("business_id", head).eq("status", "approved"));
await count("eligibleBusinesses", db.from("businesses").select("id,business_sources!inner(status)", head)
  .in("status", ["active", "merged"]).eq("business_sources.status", "approved"));
await count("publishedReviews", db.from("reviews").select("id", head).eq("status", "published"));
await count("eligibleReviews", db.from("reviews").select("id,business:businesses!inner(id,business_sources!inner(status))", head)
  .eq("status", "published").eq("origin_kind", "first_party")
  .in("business.status", ["active", "merged"]).eq("business.business_sources.status", "approved"));
await count("newCafeRequests", db.from("contact_submissions").select("id", head)
  .eq("subject", "[cafe-intake/v1] معرفی شعبه برای بررسی").eq("status", "new"));
console.log(JSON.stringify(totals));
assert.ok(totals.eligibleReviews <= totals.publishedReviews);
assert.ok(totals.eligibleBusinesses || !totals.eligibleReviews, "Unexpected public review count");
