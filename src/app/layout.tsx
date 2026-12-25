import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Ускорение ПК и повышение FPS в играх — Boost Net",
    template: "%s",
  },
  description:
    "Boost Net — программа для оптимизации компьютера, настройки комплектующих и поиска причин низкого FPS в играх. Есть бесплатный доступ.",
  applicationName: SITE.siteName,
  authors: [{ name: SITE.siteName }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE.siteName,
    locale: SITE.locale,
    images: [{ url: SITE.defaultOg, width: 1280, height: 720, alt: "Boost Net — оптимизация ПК и повышение FPS" }],
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: SITE.analytics.googleVerification || undefined,
    yandex: SITE.analytics.yandexVerification || undefined,
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060608",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:text-black"
        >
          Перейти к содержимому
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
