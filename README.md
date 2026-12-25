# Boost-PC (boost-pc.site) — SEO-сайт о программе Boost Net

Многостраничный SEO-проект на Next.js (App Router) + TypeScript + Tailwind CSS 4.
Все страницы статически генерируются (SSG): весь текст, мета-теги и JSON-LD присутствуют в HTML без выполнения JavaScript.

## Структура проекта

```
src/
├─ app/
│  ├─ layout.tsx            # шапка, футер, аналитика, базовые метаданные
│  ├─ page.tsx              # главная страница
│  ├─ [slug]/page.tsx       # все тематические и служебные страницы (SSG, dynamicParams=false)
│  ├─ igry/page.tsx         # раздел «Игры»
│  ├─ stati/page.tsx        # каталог всех статей
│  ├─ not-found.tsx         # страница 404
│  ├─ sitemap.ts, robots.ts # sitemap.xml и robots.txt
│  └─ api/health/           # healthcheck
├─ proxy.ts                 # 308-редирект на URL со слэшем в конце
├─ components/              # Header, Footer, Breadcrumbs, CtaBlock, CtaButton, Faq, RelatedLinks, PageCard, ArticleView…
├─ content/
│  ├─ types.ts              # модель страницы (PageData)
│  ├─ index.ts              # реестр страниц, перелинковка, применение расширений
│  ├─ nav.ts                # навигация шапки и футера
│  └─ pages/                # тексты: povysit-*, uvelichit-*, hardware-*, extra-*, trust, ext-* (углублённые разделы)
└─ lib/                     # site.ts (конфигурация), seo.ts (метаданные)
scripts/check-content.ts    # проверка: битые ссылки, дубли title/description/H1, наличие всех страниц
```

## Как добавить новую SEO-страницу

1. Добавьте объект `PageData` в один из файлов `src/content/pages/*.ts` (slug, title, description, h1, sections, faq, related, ctaMid, ctaEnd).
2. Страница автоматически появится в маршрутах, sitemap.xml, каталоге `/stati/`, хлебных крошках и получит JSON-LD (Article, BreadcrumbList, FAQPage).
3. Добавьте ссылки на неё в `related` связанных страниц и при необходимости в `src/content/nav.ts`.
4. Запустите проверку: `npx tsx scripts/check-content.ts`.

В текстах поддерживается мини-разметка: `[анкор](/путь/)` — внутренняя ссылка, `**жирный**`.

## Переменные окружения (аналитика)

См. `.env.example`: `NEXT_PUBLIC_YM_ID` (Яндекс Метрика), `NEXT_PUBLIC_GA_ID` (Google Analytics),
`NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_YANDEX_VERIFICATION`. Пустые значения — скрипты не подключаются.

## Ссылка скачивания

Единственный адрес для всех CTA-кнопок задан в `src/lib/site.ts` (`SITE.downloadUrl = https://boost-pc.site/site`).

## Команды

```
npm run dev      # разработка
npm run build    # production-сборка
npm run start    # запуск production-сервера
```

## Размещение на GitHub Pages

Сайт полностью статический, поэтому размещается на GitHub Pages без сервера и базы данных.

1. Запушьте код в репозиторий на GitHub (ветка `main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. В проекте уже есть workflow `.github/workflows/deploy.yml`: при каждом push в `main`
   GitHub сам устанавливает зависимости, собирает сайт (`STATIC_EXPORT=1 npm run build`)
   и публикует папку `out/`. Первый запуск — автоматически при push или вручную
   (вкладка **Actions → Run workflow**).
4. **Свой домен:** в `public/CNAME` уже указан `boost-pc.site` — файл попадёт в сборку
   автоматически. В **Settings → Pages → Custom domain** введите `boost-pc.site` и сохраните.
5. У регистратора домена добавьте DNS-записи для корневого домена (хост `@`):
   четыре A-записи на IP GitHub Pages — `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`.
6. Дождитесь распространения DNS и статуса «DNS check successful» в Settings → Pages,
   затем включите **Enforce HTTPS**.
7. Проверьте: `https://boost-pc.site/`, `https://boost-pc.site/sitemap.xml`,
   `https://boost-pc.site/robots.txt`.

Локальная проверка статического экспорта: `STATIC_EXPORT=1 npm run build` — результат в папке `out/`.

**Важно про `/site`:** все кнопки скачивания ведут на `https://boost-pc.site/site`.
На GitHub Pages этой страницы пока нет — её нужно создать как страницу-редирект
на реальную страницу программы (например, `public/site/index.html` с meta refresh),
иначе кнопки будут вести на 404.

**Аналитика:** в **Settings → Secrets and variables → Actions → Variables** можно задать
`NEXT_PUBLIC_YM_ID`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`,
`NEXT_PUBLIC_YANDEX_VERIFICATION`. Без них сайт работает без аналитики.
