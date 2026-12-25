import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

/**
 * Мини-разметка для текстов:
 *  [анкор](/путь/)  — внутренняя ссылка
 *  [анкор](https://boost-pc.site/site) — ссылка на программу
 *  **жирный**
 */
const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter((p) => p !== "");
  const nodes: ReactNode[] = parts.map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("http")) {
        return (
          <a key={i} href={href} rel="noopener">
            {label}
          </a>
        );
      }
      return (
        <Link key={i} href={href}>
          {label}
        </Link>
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    return <span key={i}>{part}</span>;
  });
  return <>{nodes}</>;
}

/** Текст без разметки — для JSON-LD и meta */
export function stripRich(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}

export const DOWNLOAD_URL = SITE.downloadUrl;
