import Image from "next/image";
import type { BlogPost, ContentBlock } from "@/lib/data/blog-posts";
import { BlogMeta } from "@/components/blog/BlogMeta";
import { Container } from "@/components/ui/Container";
import { TAG_BADGE } from "@/components/ui/styles";
import Link from "next/link";
import { CafeBudget } from "./CafeBudget";
import { CopyGuide } from "./CopyGuide";
import { BUDGET_PATH, COMPARE_PATH, GUIDE_PATH, SITE_URL } from "@/lib/site";

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "subhead":
      return (
        <h2 className="mb-3 mt-10 text-xl font-black leading-9 text-strong sm:text-2xl">
          {block.text}
        </h2>
      );
    case "paragraph":
      return (
        <p className="text-base font-normal leading-[2.1] text-[#c5cfdd] md:text-[1.1rem]">
          {block.text}
        </p>
      );
    case "quote":
      return (
        <Container>
          <div className="p-6 rounded-[14px] border border-mint/25 border-r-4 border-r-mint backdrop-blur-[14px] mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] bg-[linear-gradient(135deg,rgba(91,230,178,0.12),rgba(91,230,178,0.04))] md:px-16 md:pt-10 md:pb-9 md:mb-16">
            <p className="italic font-medium text-[0.95rem] leading-[1.85] text-strong mb-4 md:text-base">
              {block.text}
            </p>
            <h6 className="font-semibold text-base leading-[1.75] text-mint md:text-[1.0625rem]">
              {block.author}
            </h6>
          </div>
        </Container>
      );
    case "learn-list":
      return (
        <Container className="mb-8 md:mb-16">
          <h6 className="text-[1.1rem] font-bold leading-[1.6] text-strong mb-4 md:mb-6">
            {block.heading}
          </h6>
          <ul className="grid grid-cols-1 gap-2 list-none w-full md:grid-cols-2 md:gap-4 lg:w-4/5">
            {block.items.map((item, i) => (
              <li key={i} className="flex items-center gap-[0.6rem]">
                <div className="flex items-center justify-center w-[22px] h-[22px] rounded-full bg-mint/15 border border-mint/30 text-mint text-[0.85rem] font-bold shrink-0">
                  ✓
                </div>
                <p className="text-[15px] font-normal leading-[2.2] text-muted">{item}</p>
              </li>
            ))}
          </ul>
        </Container>
      );
    case "image":
      return (
        <Container>
          <div className="relative w-full h-80 rounded-[1.25rem] overflow-hidden mb-8 border border-glass-border md:h-auto md:aspect-video md:mb-12 lg:w-5/6 lg:mx-auto">
            <Image
              src={block.src}
              alt={block.alt ?? ""}
              fill
              sizes="(min-width: 1024px) 1000px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      );
    case "requirements":
      return (
        <Container>
          <div className="mb-8 lg:w-5/6 lg:mx-auto">
            <h6 className="text-[1.0625rem] leading-[1.75] font-semibold mb-2 text-strong">
              {block.heading}
            </h6>
            <ul className="pr-6 list-disc">
              {block.items.map((item, i) => (
                <li
                  key={i}
                  className="font-normal leading-[2.2] text-[15px] text-muted marker:text-mint"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      );
    case "html":
      return (
        <div
          className="wp-content"
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      );
  }
}

export function PostContent({ post }: { post: BlogPost }) {
  const path = "/blog/" + post.slug;
  return (
    <Container>
      <article className="mx-auto max-w-[740px] pb-5 pt-4 sm:pt-10">
        <h1 className="mb-5 text-[1.8rem] font-black leading-[1.5] text-strong sm:text-[2.35rem]">
          {post.title}
        </h1>
        <BlogMeta post={post} />
        <p className="my-7 text-lg leading-9 text-strong">{post.excerpt}</p>
        {!post.reviewedOn && (
          <div className="relative mb-8 aspect-[16/7] overflow-hidden rounded-3xl">
            <Image src={post.image} alt="" fill sizes="(min-width: 800px) 740px, 100vw" className="object-cover" />
          </div>
        )}
        {path === BUDGET_PATH && <CafeBudget />}
        {(path === BUDGET_PATH || path === GUIDE_PATH) && (
          <Link href={COMPARE_PATH} className="mt-5 inline-flex min-h-12 items-center rounded-full border border-mint/40 px-5 text-sm font-bold text-mint hover:bg-mint/10">
            مقایسهٔ هزینهٔ دو یا سه کافه
          </Link>
        )}
        <div className="[&>p+p]:mt-5">
          {post.content.map((block, i) => <Block key={i} block={block} />)}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-y border-glass-border py-5">
          <CopyGuide url={SITE_URL + path} />
          <Link href="/contact" className="inline-flex min-h-11 items-center text-sm text-mint underline underline-offset-8">
            پیشنهاد اصلاح راهنما
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map(tag => <span key={tag} className={TAG_BADGE}>{tag}</span>)}
        </div>
      </article>
    </Container>
  );
}
