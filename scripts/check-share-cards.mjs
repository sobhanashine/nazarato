import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Check metadata in the initial document head, without JavaScript or a third-party share.
const base = new URL(process.argv[2] ?? "http://127.0.0.1:3020");
const reviewed = JSON.parse(readFileSync(new URL("../lib/indexable.json", import.meta.url), "utf8"));
const paths = new Set();

async function get(path) {
  const response = await fetch(new URL(path, base), {
    redirect: "error", signal: AbortSignal.timeout(25_000),
    headers: { "user-agent": "Nazarato-Preview-Check/1.0 Twitterbot" },
  });
  assert.equal(response.status, 200, path);
  return response;
}

for (const path of reviewed) {
  const body = await (await get(path)).text();
  const head = body.split("</head>")[0];
  const tags = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag);
  function content(key) {
    const matches = tags.filter(tag => tag.includes('property="' + key + '"') || tag.includes('name="' + key + '"'));
    assert.equal(matches.length, 1, path + " " + key);
    const value = matches[0].match(/\bcontent="([^"]+)"/)?.[1];
    assert.ok(value, path + " missing " + key);
    return value;
  }
  assert.equal(new URL(content("og:url")).href, "https://nazarato.ir" + path);
  const image = new URL(content("og:image"));
  assert.equal(image.origin, "https://nazarato.ir");
  assert.match(image.pathname, /^\/share\/[a-z0-9-]+\.jpg$/);
  assert.equal(image.href, image.origin + image.pathname);
  assert.equal(content("twitter:card"), "summary_large_image");
  assert.equal(content("twitter:image"), image.href);
  assert.equal(content("og:image:width"), "1200");
  assert.equal(content("og:image:height"), "630");
  assert.equal(content("og:image:alt"), content("og:title"));
  assert.equal(content("twitter:image:alt"), content("og:title"));
  assert.ok(!paths.has(image.pathname), "Duplicate image on " + path);
  paths.add(image.pathname);
  const file = await get(image.pathname);
  assert.match(file.headers.get("content-type") ?? "", /^image\/jpeg/i);
  const bytes = Buffer.from(await file.arrayBuffer());
  const expected = readFileSync(new URL("../public" + image.pathname, import.meta.url));
  assert.ok(bytes.equals(expected), "Different served artwork for " + path);
  console.log("PASS", path, image.pathname, bytes.length);
}
console.log("PASS", paths.size, "distinct public link previews");
