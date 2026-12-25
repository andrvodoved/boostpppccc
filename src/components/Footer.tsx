import Link from "next/link";
import { FOOTER_COLUMNS } from "@/content/nav";
import { SITE } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { Logo } from "./Logo";
import { CtaButton } from "./CtaButton";

export function Footer() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.siteName,
    url: SITE.url,
    logo: `${SITE.url}/icon.svg`,
    description:
      "Информационный проект о программе Boost Net: оптимизация компьютера, настройка комплектующих и повышение FPS в играх.",
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.siteName,
    url: SITE.url,
    inLanguage: "ru-RU",
  };
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Boost Net — на главную">
              <Logo size={40} />
              <span className="text-xl font-extrabold text-white">
                Boost <span className="glow-text">Net</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Материалы об оптимизации Windows, настройке комплектующих и повышении FPS в играх — и о том, чем в этом
              может помочь Boost Net. У программы есть бесплатный доступ.
            </p>
            <div className="mt-5">
              <CtaButton size="sm" icon="download" place="footer">
                Скачать Boost Net
              </CtaButton>
            </div>
          </div>
          <nav aria-label="Навигация в футере" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="mb-4 text-sm font-bold tracking-wider text-white uppercase">{col.title}</p>
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-muted transition-colors hover:text-amber">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          <p className="m-0">
            © {new Date().getFullYear()} {SITE.siteName}. Информационный сайт о программе Boost Net. Материалы носят
            справочный характер, результат оптимизации зависит от конфигурации компьютера и не гарантируется. Названия
            игр и компонентов принадлежат их владельцам и используются в информационных целях.
          </p>
          <p className="m-0">
            Сайт не заявляет статус официального ресурса разработчика Boost Net, если иное не указано на странице{" "}
            <Link href="/about/" className="link-inline">
              «О проекте»
            </Link>
            .
          </p>
        </div>
      </div>
      <JsonLd data={[org, website]} />
    </footer>
  );
}
