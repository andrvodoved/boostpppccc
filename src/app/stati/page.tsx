import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBlock } from "@/components/CtaBlock";
import { PageCard } from "@/components/PageCard";
import { ALL_PAGES } from "@/content";
import { buildStaticMetadata } from "@/lib/seo";

export const metadata: Metadata = buildStaticMetadata({
  path: "/stati/",
  title: "Все статьи об оптимизации ПК и повышении FPS | Boost Net",
  description:
    "Каталог руководств: как повысить и увеличить FPS в играх, разгон и оптимизация комплектующих, очистка и ускорение Windows. Удобная навигация по всем материалам.",
});

export default function CatalogPage() {
  const by = (g: string) => ALL_PAGES.filter((p) => p.group === g);
  const groups = [
    {
      id: "povysit",
      title: "Как повысить FPS в играх",
      text: "Практические руководства: общая методика и настройки для CS2, GTA 5, Dota 2, PUBG и Rust.",
      pages: by("fps-povysit"),
    },
    {
      id: "uvelichit",
      title: "Как увеличить FPS в играх",
      text: "Другой взгляд на проблему: диагностика, сценарии для разных ПК и ситуаций в играх.",
      pages: by("fps-uvelichit"),
    },
    {
      id: "komplektuyushchie",
      title: "Разгон и оптимизация комплектующих",
      text: "Оперативная память, видеокарта, процессор, HDD и SSD — с описанием рисков и ограничений.",
      pages: by("hardware"),
    },
    {
      id: "rukovodstva",
      title: "Оптимизация Windows и диагностика",
      text: "Ускорение компьютера, очистка от мусора, поиск причин низкого FPS и настройки для игр.",
      pages: by("extra"),
    },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs items={[{ name: "Все статьи" }]} />
      <span className="eyebrow">Каталог</span>
      <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.1] font-black tracking-tight text-white">
        Все статьи об оптимизации ПК и повышении FPS
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#c4c4cf]">
        Выберите тему: от общих руководств до разбора конкретных игр и комплектующих. Каждый материал содержит
        практические шаги, предупреждения о рисках и рекомендации, как Boost Net может помочь в решении задачи.
      </p>

      <nav aria-label="Разделы каталога" className="mt-8 flex flex-wrap gap-2">
        {groups.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="btn btn-ghost btn-sm">
            {g.title}
          </a>
        ))}
      </nav>

      {groups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mt-14">
          <h2 id={`${g.id}-h`} className="text-2xl font-extrabold text-white sm:text-3xl">
            {g.title}
          </h2>
          <p className="mt-2 mb-6 max-w-3xl text-muted">{g.text}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.pages.map((p) => (
              <PageCard key={p.slug} page={p} />
            ))}
          </div>
        </section>
      ))}

      <div className="mt-6">
        <CtaBlock
          cta={{
            title: "Не хотите разбираться во всех настройках вручную?",
            text: "Boost Net помогает анализировать систему, оптимизировать комплектующие и подбирать настройки под конкретные игры. У программы есть бесплатный доступ.",
            button: "Попробовать бесплатно",
          }}
          variant="split"
          place="catalog"
        />
      </div>
    </div>
  );
}
