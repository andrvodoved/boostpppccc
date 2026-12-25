/**
 * Центральная конфигурация сайта.
 * Идентификаторы аналитики задаются через переменные окружения:
 *   NEXT_PUBLIC_YM_ID  — номер счётчика Яндекс Метрики
 *   NEXT_PUBLIC_GA_ID  — идентификатор Google Analytics (G-XXXXXXXXXX)
 *   NEXT_PUBLIC_GSC_VERIFICATION    — код подтверждения Google Search Console
 *   NEXT_PUBLIC_YANDEX_VERIFICATION — код подтверждения Яндекс Вебмастера
 */
export const SITE = {
  name: "Boost Net",
  siteName: "Boost-PC",
  domain: "boost-pc.site",
  url: "https://boost-pc.site",
  /** Единственный адрес для всех кнопок «Скачать» / «Попробовать» */
  downloadUrl: "https://boost-pc.site/site",
  locale: "ru_RU",
  defaultOg: "/images/hero-dashboard.jpg",
  analytics: {
    yandexMetrikaId: process.env.NEXT_PUBLIC_YM_ID ?? "",
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID ?? "",
    googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
    yandexVerification: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? "",
  },
  /** Дата последнего обновления контента (ISO) — используется в sitemap и Article */
  contentUpdated: "2026-01-15",
} as const;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path}`;
}

export function pagePath(slug: string): string {
  return slug === "" ? "/" : `/${slug}/`;
}
