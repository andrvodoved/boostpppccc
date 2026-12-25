import type { Block, PageData } from "@/content/types";
import { getRelatedPages } from "@/content";
import { SITE, absoluteUrl, pagePath } from "@/lib/site";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { CtaBlock } from "./CtaBlock";
import { CtaButton } from "./CtaButton";
import { Faq } from "./Faq";
import { GameBadge } from "./GameBadge";
import { IconBulb, IconInfo, IconList, IconWarn } from "./Icons";
import { JsonLd } from "./JsonLd";
import { RelatedLinks } from "./RelatedLinks";
import { RichText, stripRich } from "./RichText";
import { SiteImage } from "./SiteImage";

const NOTE_STYLE = {
  info: { cls: "border-sky-400/25 bg-sky-400/[0.06]", icon: IconInfo, color: "text-sky-300" },
  warn: { cls: "border-red-400/30 bg-red-500/[0.07]", icon: IconWarn, color: "text-red-300" },
  tip: { cls: "border-amber/30 bg-amber/[0.07]", icon: IconBulb, color: "text-amber" },
} as const;

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((t) => (
            <li key={t}>
              <RichText text={t} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((t) => (
            <li key={t}>
              <RichText text={t} />
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="table-wrap" role="region" aria-label={block.caption ?? "Таблица"} tabIndex={0}>
          <table>
            {block.caption && <caption>{block.caption}</caption>}
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note": {
      const s = NOTE_STYLE[block.tone];
      const Icon = s.icon;
      return (
        <div className={`my-6 rounded-2xl border p-5 ${s.cls}`} role="note">
          <p className={`!mb-2 flex items-center gap-2 font-bold ${s.color}`}>
            <Icon size={20} className="shrink-0" />
            {block.title}
          </p>
          <p className="!mb-0 !text-[0.98rem]">
            <RichText text={block.text} />
          </p>
        </div>
      );
    }
    case "cta":
      return <CtaBlock cta={block.cta} variant="inline" place="article-inline" />;
  }
}

type Group = { kind: "prose"; blocks: Block[] } | { kind: "cta"; cta: Extract<Block, { type: "cta" }>["cta"] };

/** Разбивает раздел на группы: текст (в .prose-bn) и рекламные вставки (вне типографики статьи) */
function SectionView({ section }: { section: PageData["sections"][number] }) {
  const groups: Group[] = [{ kind: "prose", blocks: [] }];
  for (const b of section.blocks) {
    if (b.type === "cta") {
      groups.push({ kind: "cta", cta: b.cta });
      groups.push({ kind: "prose", blocks: [] });
    } else {
      (groups[groups.length - 1] as { kind: "prose"; blocks: Block[] }).blocks.push(b);
    }
  }
  return (
    <section id={section.id} aria-labelledby={`${section.id}-h`} className="mb-12">
      {groups.map((g, gi) =>
        g.kind === "cta" ? (
          <CtaBlock key={gi} cta={g.cta} variant="inline" place="article-inline" />
        ) : g.blocks.length === 0 && gi !== 0 ? null : (
          <div key={gi} className="prose-bn">
            {gi === 0 && <h2 id={`${section.id}-h`}>{section.h2}</h2>}
            {g.blocks.map((b, j) => (
              <BlockView key={j} block={b} />
            ))}
          </div>
        ),
      )}
    </section>
  );
}

function countWords(page: PageData): number {
  let text = page.lead + " ";
  for (const s of page.sections) {
    text += s.h2 + " ";
    for (const b of s.blocks) {
      if (b.type === "p" || b.type === "h3") text += b.text + " ";
      else if (b.type === "ul" || b.type === "ol") text += b.items.join(" ") + " ";
      else if (b.type === "table") text += b.rows.flat().join(" ") + " ";
      else if (b.type === "note") text += b.text + " ";
    }
  }
  return stripRich(text).split(/\s+/).filter(Boolean).length;
}

function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const CRUMB_PARENT: Record<PageData["group"], Crumb | null> = {
  "fps-povysit": { name: "Повышение FPS", href: "/kak-povysit-fps-v-igrah/" },
  "fps-uvelichit": { name: "Увеличение FPS", href: "/kak-uvelichit-fps-v-igrah/" },
  hardware: { name: "Комплектующие", href: "/razgon-pk-i-optimizaciya-zheleza/" },
  extra: { name: "Статьи", href: "/stati/" },
  trust: null,
};

export function ArticleView({ page }: { page: PageData }) {
  const related = getRelatedPages(page);
  const words = countWords(page);
  const minutes = Math.max(2, Math.round(words / 190));
  const updated = page.updated ?? SITE.contentUpdated;

  const crumbs: Crumb[] = [];
  const parent = CRUMB_PARENT[page.group];
  // Корневая страница кластера не повторяет саму себя в крошках
  if (parent && parent.href !== pagePath(page.slug)) crumbs.push(parent);
  crumbs.push({ name: page.label });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    inLanguage: "ru-RU",
    mainEntityOfPage: absoluteUrl(pagePath(page.slug)),
    image: absoluteUrl(page.image ? `/images/${page.image}.jpg` : SITE.defaultOg),
    dateModified: updated,
    datePublished: updated,
    author: { "@type": "Organization", name: SITE.siteName, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.siteName, url: SITE.url },
  };

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="eyebrow anim-up">{page.eyebrow}</span>
              <h1 className="anim-up anim-up-2 mt-4 text-[clamp(1.85rem,4.6vw,3.2rem)] leading-[1.1] font-black tracking-tight text-white">
                {page.h1}
              </h1>
              <p className="rich-links anim-up anim-up-3 mt-5 max-w-2xl text-lg leading-relaxed text-[#c4c4cf]">
                <RichText text={page.lead} />
              </p>
              {!page.isTrust && (
                <>
                  <div className="anim-up anim-up-4 mt-7 flex flex-col gap-3 sm:flex-row">
                    <CtaButton place="hero" icon="download" className="w-full sm:w-auto">
                      Скачать Boost Net
                    </CtaButton>
                    <a href="#sod" className="btn btn-ghost w-full sm:w-auto">
                      Читать руководство
                    </a>
                  </div>
                  <p className="mt-5 mb-0 text-sm text-muted">
                    Обновлено {formatDate(updated)} · {minutes} мин чтения · есть бесплатный доступ к Boost Net
                  </p>
                </>
              )}
            </div>
            {!page.isTrust && (
              <div className="anim-up anim-up-3">
                {page.game ? (
                  <GameBadge game={page.game} />
                ) : (
                  <SiteImage name={page.image ?? "gaming-pc"} alt={page.imageAlt} priority sizes="(min-width: 1024px) 480px, 100vw" />
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 pt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Содержание */}
          <aside id="sod" className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Содержание статьи" className="rounded-2xl border border-line bg-graphite/70 p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wider text-white uppercase">
                <IconList size={18} className="text-amber" /> Содержание
              </p>
              <ol className="m-0 grid list-none gap-1 p-0 text-sm">
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-lg px-2 py-1.5 leading-snug text-muted transition-colors hover:bg-white/[0.04] hover:text-amber"
                    >
                      {s.h2}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq-title" className="block rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-white/[0.04] hover:text-amber">
                    Частые вопросы
                  </a>
                </li>
              </ol>
            </nav>
            {!page.isTrust && (
              <div className="mt-4 hidden rounded-2xl border border-amber/25 bg-gradient-to-br from-amber/10 to-transparent p-5 lg:block">
                <p className="m-0 font-bold text-white">Boost Net</p>
                <p className="mt-1.5 mb-4 text-sm leading-relaxed text-muted">
                  Анализ системы и настройка оборудования. Есть бесплатный доступ.
                </p>
                <CtaButton size="sm" place="toc-card" icon="arrow" className="w-full">
                  Попробовать бесплатно
                </CtaButton>
              </div>
            )}
          </aside>

          {/* Текст */}
          <div className="min-w-0">
            <div>
              {page.sections.map((s, i) => (
                <div key={s.id}>
                  <SectionView section={s} />
                  {i === 1 && page.ctaMid && !page.isTrust && (
                    <div className="-mt-4 mb-12">
                      <CtaBlock cta={page.ctaMid} variant="split" place="mid" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!page.isTrust && <CtaBlock cta={page.ctaEnd} variant="split" place="end" />}
            <Faq items={page.faq} />
          </div>
        </div>

        <RelatedLinks pages={related} />
        {!page.isTrust && (
          <div className="pb-4">
            <CtaBlock
              cta={{
                title: "Готовы проверить свой компьютер?",
                text: "Загляните на страницу Boost Net, ознакомьтесь с возможностями программы и воспользуйтесь бесплатным доступом. Все материалы этого сайта — справочные: проверять настройки лучше на своей конфигурации.",
                button: "Узнать возможности Boost Net",
              }}
              variant="banner"
              place="final"
            />
          </div>
        )}
      </div>
      {!page.isTrust && <JsonLd data={articleSchema} />}
    </article>
  );
}
