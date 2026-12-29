# Main domain and early SEO launch

## Reviewed content release, 2026-12-29

The original homepage-only launch below is historical. The current reviewed set includes home, about, contact, the owner introduction, the guide index and five Persian guides. The calculator uses a visitor's own menu values in memory. An illustrative bill in the article is explicitly hypothetical. No third-party listings, reviews or new tracking are part of this release.

- Edit `lib/indexable.json` only after checking visible content, source, accurate title and description, a canonical HTTPS URL, a crawlable internal link and a useful response on mobile. Keep searches, filters, archives, account screens and unapproved profiles outside the set. Do not copy production indexing rules to staging.
- Review guides when the product or its sources change. Check the date on the page against the last actual editorial review. For a price claim, require a dated menu, unit, branch, order scope and permission to publish. Do not convert an owner submission into a verified profile.
- Run `node scripts/check-indexing.mjs <origin>` and `node scripts/check-public-profiles.mjs <origin>` on a production Worker preview and again on the served release. Test each alias at the root and a nested URL with a query. The root must not depend on an empty wildcard capture.
- After verifying the release, check the existing Search Console sitemap and sample URLs. At 14 and 28 days compare complete reporting windows for indexed URLs, impressions and clicks by page and query. Record missing observations separately. Keep private measurements on the project board.

References: [Search Essentials](https://developers.google.com/search/docs/essentials), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

## Original launch request

The founder requested `nazarato.ir` to serve the existing `main` Worker and
allowed indexing before the full product is finished. Keep the existing design.

## Scope

1. Connect the apex and `www` to production, replacing the obsolete Vercel web
   records after recording their values. Preserve unrelated DNS records.
2. Permanently redirect `www` and the public `workers.dev` alias to the apex,
   preserving path and query. Force HTTPS at Cloudflare.
3. Start indexing with the homepage: a truthful Persian introduction to the
   early product, with canonical/social metadata, robots and a one-page sitemap.
4. Keep unfinished catalog, blog, account and preview routes out of the index.
   Crawlable documents carry `noindex, follow`; this is not an access-control gate.
5. Remove test reviews, fixture ratings, unsupported counts and inactive feature
   promises from the production homepage. Preserve development preview behavior.

## Data and failure handling

- No database writes, source approvals, imported cafe data, or schema changes.
- The existing Supabase environment still contains development content; its
  cleanup and catalog publication are separate tasks before widening indexing.
- A missing Search Console property does not prevent the site from being
  crawlable. Track property verification/submission separately; do not claim
  Google has indexed a page merely because crawling is allowed.
- A failed domain connection leaves the task unfinished. Check the actual
  HTTPS page and provider release after deployment, not only DNS or Git.

## Acceptance

The apex serves the exact successful `main` release over HTTPS; aliases redirect;
the homepage permits indexing and has no sample activity; all other documents
remain noindex; sitemap and canonical use the apex; tests/build/browser pass;
Trello names the next product and SEO tasks.
