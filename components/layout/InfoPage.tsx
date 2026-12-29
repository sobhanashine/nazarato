import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";

export function InfoPage({ label, title, intro, children }: {
  label: string; title: string; intro: string; children: ReactNode;
}) {
  return (
    <>
      <Header />
      <Container>
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label }]} />
        <main className="pb-10 pt-5 sm:pt-12">
          <h1 className="max-w-[30ch] text-3xl font-black leading-[1.5] text-strong sm:text-[2.6rem]">{title}</h1>
          <p className="mb-9 mt-4 max-w-[63ch] text-base leading-9 text-[#c5cfdd] sm:text-lg">{intro}</p>
          {children}
        </main>
      </Container>
      <Footer />
    </>
  );
}
