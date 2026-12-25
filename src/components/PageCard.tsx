import Link from "next/link";
import type { PageData } from "@/content/types";
import { pagePath } from "@/lib/site";
import { IconArrow } from "./Icons";

const GROUP_LABEL: Record<PageData["group"], string> = {
  "fps-povysit": "Повышение FPS",
  "fps-uvelichit": "Увеличение FPS",
  hardware: "Комплектующие",
  extra: "Руководство",
  trust: "О проекте",
};

export function PageCard({ page, compact = false }: { page: PageData; compact?: boolean }) {
  return (
    <Link href={pagePath(page.slug)} className="card group flex h-full flex-col p-5 sm:p-6">
      <span className="eyebrow !text-[0.7rem]">{GROUP_LABEL[page.group]}</span>
      <span className="mt-3 text-[1.1rem] leading-snug font-bold text-white transition-colors group-hover:text-amber-soft">
        {page.label}
      </span>
      {!compact && (
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{page.description}</span>
      )}
      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-amber">
        Читать
        <IconArrow size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
