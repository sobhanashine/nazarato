import Link from "next/link";
import { Container } from "@/components/ui/Container";

const links = [
  ["/blog", "راهنماها"], ["/search", "جستجو"], ["/categories", "دسته‌ها"],
  ["/for-business", "معرفی کافه"], ["/about", "درباره ما"], ["/contact", "تماس با ما"],
  ["/terms", "قوانین"], ["/privacy", "حریم خصوصی"],
];

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-glass-border bg-[#080b14]/60 py-5">
      <Container className="flex flex-col items-center justify-between gap-3 lg:flex-row">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-black text-mint">
          نظراتو <span className="text-sm font-normal text-muted" dir="ltr">nazarato.ir</span>
        </Link>
        <nav aria-label="پایین صفحه" className="flex flex-wrap justify-center gap-x-5 text-sm text-muted">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:text-mint">{label}</Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
