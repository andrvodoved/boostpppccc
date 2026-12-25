import type { Extension, PageData } from "./types";
import { povysit1 } from "./pages/povysit-1";
import { povysit2 } from "./pages/povysit-2";
import { uvelichit1 } from "./pages/uvelichit-1";
import { uvelichit2 } from "./pages/uvelichit-2";
import { hardware1 } from "./pages/hardware-1";
import { hardware2 } from "./pages/hardware-2";
import { extra1 } from "./pages/extra-1";
import { extra2 } from "./pages/extra-2";
import { extra3 } from "./pages/extra-3";
import { trustPages } from "./pages/trust";
import { ext1 } from "./pages/ext-1";
import { ext2 } from "./pages/ext-2";
import { ext3 } from "./pages/ext-3";
import { ext4 } from "./pages/ext-4";
import { ext5 } from "./pages/ext-5";

const BASE_PAGES: PageData[] = [
  ...povysit1,
  ...povysit2,
  ...uvelichit1,
  ...uvelichit2,
  ...hardware1,
  ...hardware2,
  ...extra1,
  ...extra2,
  ...extra3,
  ...trustPages,
];

function applyExtensions(pages: PageData[], extensions: Extension[]): PageData[] {
  for (const e of extensions) {
    if (!pages.some((p) => p.slug === e.slug)) throw new Error(`Расширение для несуществующей страницы: ${e.slug}`);
  }
  return pages.map((page) =>
    extensions
      .filter((e) => e.slug === page.slug)
      .reduce<PageData>((acc, e) => {
        const target = e.before ?? "boost-net";
        const idx = acc.sections.findIndex((s) => s.id === target);
        const sections = [...acc.sections];
        if (idx === -1) sections.push(...e.sections);
        else sections.splice(idx, 0, ...e.sections);
        return { ...acc, sections, faq: [...acc.faq, ...(e.faq ?? [])] };
      }, page),
  );
}

export const ALL_PAGES: PageData[] = applyExtensions(BASE_PAGES, [...ext1, ...ext2, ...ext3, ...ext4, ...ext5]);

const PAGE_MAP = new Map<string, PageData>(ALL_PAGES.map((p) => [p.slug, p]));

export function getPage(slug: string): PageData | undefined {
  return PAGE_MAP.get(slug);
}

export function mustGetPage(slug: string): PageData {
  const p = PAGE_MAP.get(slug);
  if (!p) throw new Error(`Страница не найдена в контенте: ${slug}`);
  return p;
}

export function getRelatedPages(page: PageData): PageData[] {
  return page.related.map((s) => mustGetPage(s));
}

export function pagesByGroup(group: PageData["group"]): PageData[] {
  return ALL_PAGES.filter((p) => p.group === group);
}

export const GAME_ORDER = ["cs2", "gta5", "dota2", "pubg", "rust"] as const;

export function gamePages(group: "fps-povysit" | "fps-uvelichit"): PageData[] {
  const games = ALL_PAGES.filter((p) => p.group === group && p.game);
  return GAME_ORDER.map((g) => games.find((p) => p.game === g)).filter((p): p is PageData => Boolean(p));
}
