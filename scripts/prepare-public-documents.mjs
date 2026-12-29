import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

// Only build-time documents, never arbitrary cache entries or database results.
const read = file => readFileSync(file, "utf8");
const { routes } = JSON.parse(read(".next/prerender-manifest.json"));
const reviewed = JSON.parse(read("lib/indexable.json"));
const documents = {};
const publicOrigin = "https://nazarato.ir";
const sitemap = read(".next/server/app/sitemap.xml.body");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address]) => {
  const url = new URL(address);
  assert.equal(url.origin, publicOrigin);
  assert.ok(reviewed.includes(url.pathname) && /^\/[a-z0-9/-]*$/.test(url.pathname));
  return url.pathname;
});
assert.ok(paths.includes("/") && paths.includes("/compare-cafes"));
for (const path of paths) {
  const route = routes[path];
  assert.ok(route?.response === "complete" && route.initialRevalidateSeconds === false, "Expected static output for " + path);
  const html = read(".next/server/app" + (path === "/" ? "/index" : path) + ".html");
  assert.ok(html.includes('rel="canonical" href="' + publicOrigin + path + '"') ||
    (path === "/" && html.includes('rel="canonical" href="' + publicOrigin + '"')));
  assert.ok(html.includes('name="robots" content="index, follow"'));
  assert.doesNotMatch(html, /NEXT_HTTP_ERROR_FALLBACK|__next_error__|name="robots" content="noindex/);
  documents[path] = html;
}
documents["/robots.txt"] = read(".next/server/app/robots.txt.body");
documents["/sitemap.xml"] = sitemap;
// A production build must never have a usable private preview.
assert.equal(JSON.parse(read(".next/server/app/preview/golsar.meta")).status, 404);
documents["/preview/golsar"] = read(".next/server/app/_not-found.html");
writeFileSync(".public-documents.json", JSON.stringify(documents));
console.log("Prepared", paths.length, "reviewed pages, crawler files and a closed preview");
