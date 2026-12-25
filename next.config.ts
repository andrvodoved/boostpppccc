import type { NextConfig } from "next";

/**
 * Для GitHub Pages сайт собирается как статический экспорт (папка out/).
 * В workflow (.github/workflows/deploy.yml) при сборке задаётся STATIC_EXPORT=1.
 * В обычном режиме (локальная разработка, preview) сайт работает как
 * стандартный Next.js, и `next start` доступен.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const } : {}),
  trailingSlash: true,
  // Редиректы на URL со слэшем обрабатывает src/proxy.ts (кроме /api и /site),
  // чтобы /api/health отвечал напрямую с 200.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    // При статическом экспорте серверная оптимизация изображений недоступна,
    // поэтому изображения отдаются как есть (они уже оптимизированы при создании).
    unoptimized: true,
  },
};

export default nextConfig;
