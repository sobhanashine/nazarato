import { publicMetadata, SITE_URL } from "@/lib/site";
import { StructuredData } from "@/components/ui/StructuredData";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PostContent } from "@/components/blog/PostContent";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import {
  blogPosts,
  getBlogPost,
  getRelatedPosts,
} from "@/lib/data/blog-posts";
import type { BlogPost } from "@/lib/data/blog-posts";
import {
  fetchPostsFromWp,
  fetchPostBySlugFromWp,
  fetchPostSlugsFromWp,
  isWpEnabled,
} from "@/lib/wp";

/** Pool of posts we score against for related-posts ranking. */
async function loadPool(): Promise<BlogPost[]> {
  if (!isWpEnabled) return blogPosts;
  try {
    return await fetchPostsFromWp();
  } catch (err) {
    console.error("[blog] WP pool fetch failed, using static fallback:", err);
    return blogPosts;
  }
}

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  if (!isWpEnabled) return blogPosts.map((p) => ({ slug: p.slug }));
  try {
    const slugs = await fetchPostSlugsFromWp();
    return slugs.map((slug) => ({ slug }));
  } catch (err) {
    console.error("[blog] WP slug fetch failed, using static fallback:", err);
    return blogPosts.map((p) => ({ slug: p.slug }));
  }
}

async function loadPost(slug: string): Promise<BlogPost | null> {
  if (!isWpEnabled) return getBlogPost(slug) ?? null;
  try {
    const wp = await fetchPostBySlugFromWp(slug);
    return wp ?? getBlogPost(slug) ?? null;
  } catch (err) {
    console.error("[blog] WP post fetch failed, using static fallback:", err);
    return getBlogPost(slug) ?? null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return { title: "بلاگ – نظراتو" };
  return publicMetadata("/blog/" + slug, post.title + " | نظراتو", post.excerpt, true);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [post, pool] = await Promise.all([loadPost(slug), loadPool()]);
  if (!post) {
    // Preserve inbound links to retired demo material without serving sample claims.
    if (!isWpEnabled && ["importance-of-customer-reviews", "best-iranian-brands-1403"].includes(slug)) {
      return (
        <>
          <Header />
          <Container>
            <main className="py-24 text-center">
              <h1 className="text-2xl font-black">این مطلب آزمایشی از دسترس خارج شده است</h1>
              <Link href="/blog" className="mt-6 inline-flex min-h-11 items-center text-mint">راهنماهای تازهٔ نظراتو</Link>
            </main>
          </Container>
          <Footer />
        </>
      );
    }
    notFound();
  }

  const related = getRelatedPosts(pool, post.slug, 3);

  return (
    <>
      <Header />
      <Container>
        <Breadcrumb
          items={[
            { label: "خانه", href: "/" },
            { label: "راهنماها", href: "/blog" },
            { label: post.title },
          ]}
        />
      </Container>
      <main>
        {!isWpEnabled && <StructuredData data={{
          "@type": "Article", headline: post.title, description: post.excerpt,
          inLanguage: "fa-IR", mainEntityOfPage: SITE_URL + "/blog/" + post.slug,
          dateModified: post.reviewedOn,
          author: { "@type": "Organization", name: post.author.name, url: SITE_URL + "/about" },
        }} />}
        <PostContent post={post} />
      </main>
      <Container>
        <RelatedPosts posts={related} />
      </Container>
      <Footer />
    </>
  );
}
