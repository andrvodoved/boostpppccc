import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBlock } from "@/components/CtaBlock";
import { GameBadge, GAMES } from "@/components/GameBadge";
import { IconArrow } from "@/components/Icons";
import { gamePages, mustGetPage } from "@/content";
import { GAME_ORDER } from "@/content";
import { buildStaticMetadata } from "@/lib/seo";
import { pagePath } from "@/lib/site";

export const metadata: Metadata = buildStaticMetadata({
  path: "/igry/",
  title: "Повышение FPS в играх: CS2, GTA 5, Dota 2, PUBG, Rust | Boost Net",
  description:
    "Руководства по повышению и увеличению FPS в популярных играх: CS2, GTA 5, Dota 2, PUBG и Rust. Настройки графики, системы и помощь Boost Net для каждой игры.",
  image: "/images/gaming-setup.jpg",
});

export default function GamesHubPage() {
  const povysit = gamePages("fps-povysit");
  const uvelichit = gamePages("fps-uvelichit");
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs items={[{ name: "Игры" }]} />
      <span className="eyebrow">Игры</span>
      <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.1] font-black tracking-tight text-white">
        Как повысить FPS в популярных играх
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#c4c4cf]">
        Для каждой игры — два самостоятельных материала. В первом разобраны настройки графики и системы, во втором —
        диагностика узких мест и сценарии для разных конфигураций. Общие руководства:{" "}
        <Link href="/kak-povysit-fps-v-igrah/" className="link-inline">
          как повысить FPS в играх
        </Link>{" "}
        и{" "}
        <Link href="/kak-uvelichit-fps-v-igrah/" className="link-inline">
          как увеличить FPS в играх
        </Link>
        .
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GAME_ORDER.map((key) => {
          const g = GAMES[key];
          const a = povysit.find((p) => p.game === key);
          const b = uvelichit.find((p) => p.game === key);
          if (!a || !b) return null;
          return (
            <article key={key} className="card card-hover flex flex-col overflow-hidden p-3">
              <GameBadge game={key} className="!rounded-2xl" />
              <div className="flex flex-1 flex-col p-3 pt-5">
                <h2 className="m-0 text-xl font-extrabold text-white">{g.name}</h2>
                <p className="mt-2 mb-4 text-sm leading-relaxed text-muted">
                  Настройка графики, системы и поиск причин просадок для игры {g.name}.
                </p>
                <ul className="m-0 mt-auto grid list-none gap-2 p-0">
                  {[a, b].map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={pagePath(p.slug)}
                        className="group flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-amber/50 hover:text-amber-soft"
                      >
                        {p.label}
                        <IconArrow size={16} className="shrink-0 text-amber transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-16" aria-labelledby="obshchee">
        <h2 id="obshchee" className="text-2xl font-extrabold text-white sm:text-3xl">
          Универсальные материалы для любой игры
        </h2>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "pochemu-nizkiy-fps-v-igrah",
            "kak-ubrat-foto-i-mikrofrizy-v-igrah",
            "luchshie-nastroyki-pk-dlya-igr",
            "programmy-dlya-povysheniya-fps",
            "kak-optimizirovat-videokartu",
            "kak-umenshit-nagruzku-na-processor",
          ].map((s) => {
            const p = mustGetPage(s);
            return (
              <li key={s}>
                <Link href={pagePath(s)} className="card flex min-h-[56px] items-center justify-between gap-3 px-5 py-4 font-semibold text-white">
                  {p.label}
                  <IconArrow size={16} className="shrink-0 text-amber" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-10">
        <CtaBlock
          cta={{
            title: "Рекомендации под вашу игру — в Boost Net",
            text: "Программа анализирует систему, помогает найти причины низкого FPS и даёт рекомендации по настройке компьютера для конкретных игр. Есть бесплатный доступ.",
            button: "Скачать Boost Net",
          }}
          variant="split"
          place="games-hub"
        />
      </div>
    </div>
  );
}
