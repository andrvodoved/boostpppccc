import type { CtaSpec } from "@/content/types";
import { CtaButton } from "./CtaButton";
import { IconBolt, IconCheck } from "./Icons";
import { RichText } from "./RichText";

type Props = {
  cta: CtaSpec;
  variant?: "banner" | "inline" | "split";
  perks?: string[];
  place?: string;
};

const DEFAULT_PERKS = [
  "Бесплатный доступ для знакомства с программой",
  "Анализ системы и поиск причин низкого FPS",
];

export function CtaBlock({ cta, variant = "banner", perks, place = "cta-block" }: Props) {
  if (variant === "inline") {
    return (
      <aside
        className="not-prose my-8 flex flex-col gap-4 rounded-2xl border border-amber/30 bg-gradient-to-r from-amber/10 via-graphite to-graphite p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        aria-label="Рекомендация Boost Net"
      >
        <div className="min-w-0">
          <p className="m-0 flex items-center gap-2 text-lg font-bold text-white">
            <IconBolt size={20} className="shrink-0 text-amber" />
            {cta.title}
          </p>
          <p className="rich-links mt-1.5 mb-0 text-[0.95rem] leading-relaxed text-muted">
            <RichText text={cta.text} />
          </p>
        </div>
        <CtaButton place={place} className="w-full shrink-0 sm:w-auto" icon="download">
          {cta.button}
        </CtaButton>
      </aside>
    );
  }

  const list = perks ?? DEFAULT_PERKS;
  return (
    <aside
      className="relative my-10 overflow-hidden rounded-3xl border border-amber/25 bg-gradient-to-br from-[#241706] via-graphite to-ink p-6 shadow-[0_30px_80px_-30px_rgba(255,140,20,0.35)] sm:p-10"
      aria-label="Попробуйте Boost Net"
    >
      <div className="anim-glow pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-ember/25 blur-3xl" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div
        className={`relative grid gap-8 ${variant === "split" ? "lg:grid-cols-[1.4fr_1fr] lg:items-center" : ""}`}
      >
        <div>
          <span className="eyebrow">Boost Net</span>
          <p className="mt-3 mb-3 text-2xl leading-tight font-extrabold text-white sm:text-3xl">
            {cta.title}
          </p>
          <p className="rich-links m-0 max-w-2xl text-base leading-relaxed text-[#c4c4cf]">
            <RichText text={cta.text} />
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CtaButton place={place} icon="download" className="w-full sm:w-auto">
              {cta.button}
            </CtaButton>
          </div>
        </div>
        {variant === "split" && (
          <ul className="m-0 grid list-none gap-3 p-0">
            {list.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.03] p-3.5 text-sm text-[#d7d7e0]">
                <IconCheck size={18} className="mt-0.5 shrink-0 text-amber" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
