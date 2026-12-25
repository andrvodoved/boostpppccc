import type { FaqItem } from "@/content/types";
import { IconPlus } from "./Icons";
import { JsonLd } from "./JsonLd";
import { RichText, stripRich } from "./RichText";

export function Faq({ items, title = "Частые вопросы" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: stripRich(i.a) },
    })),
  };
  return (
    <section aria-labelledby="faq-title" className="my-14">
      <h2 id="faq-title" className="mb-6 text-2xl font-extrabold text-white sm:text-3xl">
        {title}
      </h2>
      <div className="grid gap-3">
        {items.map((item, idx) => (
          <details
            key={item.q}
            className="faq group rounded-2xl border border-line bg-graphite/80 transition-colors"
            open={idx === 0}
          >
            <summary className="flex min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white sm:text-[1.05rem]">
              <h3 className="m-0 text-base font-semibold sm:text-[1.05rem]">{item.q}</h3>
              <IconPlus size={22} className="faq-icon shrink-0 text-muted transition-transform duration-300" />
            </summary>
            <div className="rich-links px-5 pb-5 text-[0.98rem] leading-relaxed text-[#bdbdc9]">
              <RichText text={item.a} />
            </div>
          </details>
        ))}
      </div>
      <JsonLd data={schema} />
    </section>
  );
}
