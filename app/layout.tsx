import { getDiscoveryCatalog } from "@/lib/data/discovery";
import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import { SmflowWidget } from "@/components/integrations/SmflowWidget";
import { Backdrop } from "@/components/layout/Backdrop";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";
import { RegisterSW } from "@/components/pwa/RegisterSW";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { ReviewSheetProvider } from "@/components/review/ReviewSheetProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e18" },
    { media: "(prefers-color-scheme: light)", color: "#0a0e18" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: false, follow: true },
  title: "نظراتو | راهنمای انتخاب کافه در رشت",
  description: "راهنمای انتخاب کافه و خواندن تجربه‌های مشتریان در نظراتو",
  applicationName: "نظراتو",
  appleWebApp: {
    capable: true,
    title: "نظراتو",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.webp", type: "image/webp" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon.webp"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Do not freeze any business records into the public build. The picker loads them on demand.
  const { businesses, local } = process.env.NODE_ENV === "development"
    ? await getDiscoveryCatalog() : { businesses: [], local: false };
  return (
    <html
      lang="fa"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${vazirmatn.variable} scroll-smooth scheme-dark`}
    >
      <body className="relative min-h-screen overflow-x-hidden bg-[#06080f] text-strong antialiased [text-rendering:optimizeLegibility] selection:bg-mint/35 selection:text-white pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0">
        <Backdrop />
        <ReviewSheetProvider businesses={businesses} localPreview={local}>
          {children}
          <MobileTabBar />
        </ReviewSheetProvider>
        <InstallPrompt />
        <RegisterSW />
        <ToastProvider />
        <SmflowWidget />
      </body>
    </html>
  );
}
