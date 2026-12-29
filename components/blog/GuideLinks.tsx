import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import type { BlogPost } from "@/lib/data/blog-posts";

export function GuideLinks({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="divide-y divide-glass-border border-y border-glass-border">
      {posts.map((post, index) => (
        <Link key={post.slug} href={"/blog/" + post.slug}
          className="group grid grid-cols-[auto_1fr_auto] items-start gap-3 py-6 sm:gap-6 sm:py-8">
          <span aria-hidden className="font-bold tabular-nums text-mint leading-8">
            {(index + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
          </span>
          <div className="max-w-[72ch]">
            <h2 className="text-lg font-extrabold leading-8 text-strong group-hover:text-mint sm:text-xl">{post.title}</h2>
            <p className="mt-2 text-sm leading-7 text-muted sm:text-base sm:leading-8">{post.excerpt}</p>
          </div>
          <ArrowLeftIcon aria-hidden className="mt-2 h-5 w-5 text-mint transition-transform group-hover:-translate-x-1" />
        </Link>
      ))}
    </div>
  );
}
