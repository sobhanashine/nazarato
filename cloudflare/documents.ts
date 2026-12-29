// A release snapshot may answer only standard document reads. Next owns navigation,
// mutations, variants and sessions. Never populate this map from an HTTP response.
const nextHeaders = ["rsc", "next-action", "next-router-state-tree", "next-router-prefetch",
  "next-router-segment-prefetch", "next-url", "authorization", "range", "x-prerender-revalidate"];

export function publicDocument(request: Request, pages: Record<string, string>): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const { hostname, pathname } = new URL(request.url);
  if (!["nazarato.ir", "localhost", "127.0.0.1"].includes(hostname) ||
      !Object.hasOwn(pages, pathname) || nextHeaders.some(name => request.headers.has(name))) return null;
  const hidden = pathname === "/preview/golsar";
  const type = pathname === "/robots.txt" ? "text/plain" :
    pathname === "/sitemap.xml" ? "application/xml" : "text/html";
  const headers = new Headers({
    "Content-Type": type + "; charset=utf-8",
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Vary": "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch, Next-Url, Accept-Encoding",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
    "X-Nazarato-Document": "prerendered",
  });
  if (hidden || type !== "text/html") headers.set("X-Robots-Tag", "noindex, follow");
  return new Response(request.method === "HEAD" ? null : pages[pathname], { status: hidden ? 404 : 200, headers });
}
