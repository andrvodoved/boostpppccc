import type { Metadata } from "next";
import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";

export const metadata: Metadata = {
  title: "Страница не найдена (404) — Boost Net",
  description: "Такой страницы нет. Перейдите на главную или в каталог статей об оптимизации ПК и повышении FPS.",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Главная" },
  { href: "/stati/", label: "Все статьи" },
  { href: "/kak-povysit-fps-v-igrah/", label: "Как повысить FPS в играх" },
  { href: "/uskorenie-kompyutera/", label: "Ускорение компьютера" },
  { href: "/igry/", label: "Игры" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="glow-text text-7xl font-black sm:text-8xl">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Страница не найдена</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        Возможно, адрес набран с ошибкой или материал был перемещён. Воспользуйтесь ссылками ниже.
      </p>
      <ul className="m-0 mt-8 flex list-none flex-wrap justify-center gap-3 p-0">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="btn btn-ghost btn-sm">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <CtaButton icon="download" place="404">
          Скачать Boost Net
        </CtaButton>
      </div>
    </div>
  );
}
