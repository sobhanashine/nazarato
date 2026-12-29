import { publicMetadata } from "@/lib/site";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PostCard } from "@/components/blog/PostCard";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { Pagination } from "@/components/blog/Pagination";
import { FilterIcon } from "@/components/icons";
import { blogPosts as fallbackPosts } from "@/lib/data/blog-posts";
import type { BlogPost } from "@/lib/data/blog-posts";
import { fetchPostsFromWp, isWpEnabled } from "@/lib/wp";

export const metadata = publicMetadata("/blog", "راهنمای کافه‌گردی در رشت و خواندن نظرات | نظراتو",
  "برای یک قرار در گلسار، هزینهٔ میز را با منو مقایسه کن، سؤال‌های پیش از رزرو را ببین و روش خواندن و نوشتن تجربهٔ مفید را یاد بگیر."
);

/** Posts per page on the blog listing. */
const PAGE_SIZE = 5;

async function loadPosts(): Promise<BlogPost[]> {
  try {
    return await fetchPostsFromWp();
  } catch (err) {
    console.error("[blog] WP fetch failed, using static fallback:", err);
    return fallbackPosts;
  }
}

/** Coerce a `?page=` searchParam (Next can deliver string | string[] | undefined). */
function parsePage(raw: string | string[] | undefined): number {
  const v = Array.isArray(raw) ? raw[0] : raw;
  const n = Number.parseInt(v ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  if (!isWpEnabled) {
    return (
      <>
        <Header />
        <Container>
          <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "راهنماها" }]} />
          <main className="mx-auto max-w-4xl py-6 sm:py-12">
            <h1 className="text-3xl font-black leading-normal sm:text-4xl">راهنمای کافه‌گردی در رشت و خواندن نظرات</h1>
            <p className="mb-9 mt-4 text-base leading-8 text-muted">
              از برآورد هزینهٔ قرار تا نوشتن تجربهٔ شخصی. برای شروع، راهنمایی را انتخاب کن که به برنامه‌ات نزدیک‌تر است.
            </p>
            <GuideLinks posts={fallbackPosts} />
          </main>
        </Container>
        <Footer />
      </>
    );
  }
  const posts = await loadPosts();
  const { page: rawPage } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const page = Math.min(parsePage(rawPage), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const visible = posts.slice(start, start + PAGE_SIZE);

  return (
    <>
      <Header />
      <Container>
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "بلاگ" }]} />
      </Container>
      <PageBanner title="راهنماهای نظراتو" subtitle="مطالب و آموزش‌های نظراتو" />

      <Container>
        <div className="flex flex-col gap-8 mb-16 lg:flex-row-reverse lg:justify-between lg:gap-12 lg:mb-20">
          <main className="w-full lg:w-[58%]">
            <div className="mb-6 lg:hidden">
              <button
                className="inline-flex items-center gap-2 py-[0.65rem] px-4 bg-glass border border-glass-border rounded-xl shadow-[var(--shadow-sm)] backdrop-blur-[18px] backdrop-saturate-[160%] text-strong text-sm font-medium cursor-pointer transition-[background,border-color] duration-200 hover:bg-glass-hover hover:border-glass-border-hi [&_svg]:w-4 [&_svg]:h-4 [&_svg]:text-mint"
                type="button"
              >
                <span>فیلترها</span>
                <FilterIcon />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {visible.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>

            <Pagination
              basePath="/blog"
              totalPages={totalPages}
              currentPage={page}
            />
          </main>

          <BlogSidebar />
        </div>
      </Container>
      <Footer />
    </>
  );
}
