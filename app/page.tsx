import { getDiscoveryCatalog } from "@/lib/data/discovery";
import { getPreferredArea } from "@/lib/local-area-server";
import { LocalDiscovery } from "@/components/search/LocalDiscovery";
import { parseSearchParams, searchCategories } from "@/lib/search";
import { businessInArea } from "@/lib/local-area";
import { golsarCategories } from "@/lib/preview/golsar-categories";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ReviewSheetAutoOpen } from "@/components/review/ReviewSheetAutoOpen";
import { Blog } from "@/components/sections/Blog";
import { Categories } from "@/components/sections/Categories";
import { ForBusinessCTA } from "@/components/sections/ForBusinessCTA";
import { HeroSearch } from "@/components/sections/HeroSearch";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { HowToReview } from "@/components/sections/HowToReview";
import { InstagramShops } from "@/components/sections/InstagramShops";
import { RecentReviews } from "@/components/sections/RecentReviews";
import { CafeHome } from "@/components/sections/CafeHome";
import { StructuredData } from "@/components/ui/StructuredData";
import { publicMetadata, SITE_URL } from "@/lib/site";

export const metadata = publicMetadata("/",
  "نظراتو | راهنمای انتخاب کافه در رشت و محاسبه هزینه",
  "هزینهٔ کافه را با قیمت‌های منو حساب کن، برای قرار در گلسار رشت میز مناسب انتخاب کن و تجربه‌های مشتریان را دقیق‌تر بخوان."
);

export default async function HomePage() {
  const { businesses, local } = await getDiscoveryCatalog();
  const earlyAccess = process.env.NODE_ENV !== "development";
  const area = await getPreferredArea();
  const query = parseSearchParams({ area }, businesses);
  const localBusinesses = businesses.filter(b => businessInArea(b, area));
  if (earlyAccess) {
    return (
      <>
        <Header />
        <main>
          <StructuredData data={{ "@type": "WebSite", name: "نظراتو", url: SITE_URL + "/", inLanguage: "fa-IR" }} />
          <CafeHome />
          <section className="mx-auto mt-10 grid max-w-2xl gap-5 px-5">
            <HeroSearch businesses={localBusinesses} />
            <LocalDiscovery key={area} query={query} categories={searchCategories(localBusinesses)} home />
          </section>
        </main>
        <Footer />
        <ReviewSheetAutoOpen />
      </>
    );
  }
  return (
    <>
      <Header />
      <Hero businesses={localBusinesses}>
        <LocalDiscovery key={area} query={query} categories={searchCategories(localBusinesses)} home />
      </Hero>
      <main>
        <RecentReviews cafes={businesses} />
        <HowItWorks />
        <Categories items={local ? golsarCategories() : undefined} local={local} />
        {!local && <InstagramShops />}
        <HowToReview businesses={businesses} />
        <ForBusinessCTA />
        <Blog />
      </main>
      <Footer />
      <ReviewSheetAutoOpen />
    </>
  );
}
