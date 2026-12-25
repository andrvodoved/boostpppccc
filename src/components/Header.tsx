"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MAIN_NAV } from "@/content/nav";
import { SITE } from "@/lib/site";
import { IconClose, IconDownload, IconMenu } from "./Icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname() ?? "/";
  // Меню открыто только для страницы, на которой его открыли: при переходе оно закрывается само
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")) && href !== "/";

  return (
    <header className="sticky top-0 z-50 border-b border-line">
      {/* Фон с размытием вынесен в отдельный слой: backdrop-filter на самой шапке ломает position: fixed у мобильного меню */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/80 backdrop-blur-xl" />
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Boost Net — на главную">
          <Logo />
          <span className="text-lg font-extrabold tracking-tight text-white">
            Boost <span className="glow-text">Net</span>
          </span>
        </Link>

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="m-0 flex list-none items-center gap-1 p-0">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-[0.93rem] font-medium transition-colors hover:text-white ${
                    isActive(item.href) ? "bg-white/[0.06] text-amber" : "text-[#b9b9c5]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.downloadUrl}
            rel="noopener"
            data-cta="header"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            <IconDownload size={18} />
            Скачать Boost Net
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.04] text-white transition-colors hover:border-amber/50 lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenFor(open ? null : pathname)}
          >
            {open ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden ${open ? "block" : "hidden"} fixed inset-x-0 top-[68px] bottom-0 overflow-y-auto border-t border-line bg-ink px-4 pt-4 pb-8`}
      >
        <nav aria-label="Мобильная навигация">
          <ul className="m-0 grid list-none gap-2 p-0">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex min-h-[52px] items-center rounded-2xl border px-5 text-[1.05rem] font-semibold ${
                    isActive(item.href)
                      ? "border-amber/40 bg-amber/10 text-amber"
                      : "border-line bg-graphite text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/stati/"
                className="flex min-h-[52px] items-center rounded-2xl border border-line bg-graphite px-5 text-[1.05rem] font-semibold text-white"
              >
                Все статьи
              </Link>
            </li>
          </ul>
        </nav>
        <a
          href={SITE.downloadUrl}
          rel="noopener"
          data-cta="header-mobile"
          className="btn btn-primary mt-5 w-full"
        >
          <IconDownload size={20} />
          Скачать Boost Net
        </a>
        <p className="mt-3 text-center text-sm text-muted">Есть бесплатный доступ</p>
      </div>
    </header>
  );
}
