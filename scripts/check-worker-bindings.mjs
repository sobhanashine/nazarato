import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Run with node --env-file=.env.local after wrangler deploy --dry-run --outdir <dir>.
// A deployment or test must choose its Supabase endpoint only from runtime bindings.
const directory = process.argv[2];
assert.ok(directory, "Pass the dry-run output directory");
const worker = readFileSync(join(directory, "worker.js"));
for (const name of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "JWT_SECRET"]) {
  const value = process.env[name];
  if (name !== "JWT_SECRET") assert.ok(value, "Missing local value for comparison: " + name);
  if (value) assert.ok(!worker.includes(value), "Bundled local binding: " + name);
}
console.log("PASS local database configuration absent from Worker code");
