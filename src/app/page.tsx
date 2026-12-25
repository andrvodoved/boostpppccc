import type { Metadata } from "next";
import Link from "next/link";
import { CtaBlock } from "@/components/CtaBlock";
import { CtaButton } from "@/components/CtaButton";
import { Faq } from "@/components/Faq";
import { GameBadge, GAMES } from "@/components/GameBadge";
import {
  IconArrow,
  IconBroom,
  IconCheck,
  IconCpu,
  IconDisk,
  IconGamepad,
  IconGauge,
  IconGpu,
  IconRam,
  IconSearch,
  IconShield,
  IconSliders,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageCard } from "@/components/PageCard";
import { SiteImage } from "@/components/SiteImage";
import { GAME_ORDER, gamePages, mustGetPage } from "@/content";
import type { FaqItem } from "@/content/types";
import { buildStaticMetadata } from "@/lib/seo";
import { pagePath } from "@/lib/site";

export const metadata: Metadata = buildStaticMetadata({
  path: "/",
  title: "Ускорение ПК и повышение FPS в играх — Boost Net",
  description:
    "Boost Net — программа для оптимизации компьютера, настройки комплектующих и поиска причин низкого FPS в играх. Руководства по играм и железу. Есть бесплатный доступ.",
});

const FAQ: FaqItem[] = [
  {
    q: "Что такое Boost Net?",
    a: "Boost Net — программа для оптимизации компьютера и повышения производительности в играх. Она помогает настраивать оперативную память, видеокарту, процессор, HDD и SSD, очищать кэш и системный мусор, анализировать причины низкого FPS и получать рекомендации для конкретных игр.",
  },
  {
    q: "Есть ли бесплатный доступ к Boost Net?",
    a: "Да, у программы предусмотрен бесплатный доступ. Актуальные условия смотрите на странице Boost Net по кнопке «Скачать Boost Net».",
  },
  {
    q: "Гарантирует ли Boost Net прирост FPS?",
    a: "Нет. Результат зависит от конфигурации компьютера, игры и причин просадок. Программа помогает проанализировать систему и подобрать подходящие настройки, но не обещает конкретных процентов.",
  },
  {
    q: "Boost Net разгоняет комплектующие?",
    a: "Программа помогает с оптимизацией и настройкой оборудования. Накопители HDD и SSD в привычном смысле не разгоняются — для них используется оптимизация. О разгоне процессора, видеокарты и памяти читайте наши руководства с описанием рисков.",
  },
  {
    q: "Нужно ли разбираться в настройках Windows, чтобы пользоваться программой?",
    a: "Нет. Одно из главных преимуществ Boost Net — вам не обязательно вникать в тонкости Windows и компьютерного железа: программа помогает проанализировать систему и определить возможные проблемы.",
  },
  {
    q: "Чем отличаются страницы «повысить FPS» и «увеличить FPS»?",
    a: "Это разные материалы. В первых — настройки графики, Windows и оборудования для конкретной игры. Во вторых — диагностика, сценарии для разных конфигураций и ситуаций в играх.",
  },
];

const BENEFITS = [
  { icon: IconSearch, title: "Анализ причин низкого FPS", text: "Помогает определить, что именно ограничивает производительность в играх." },
  { icon: IconSliders, title: "Настройка под ваши задачи", text: "Индивидуальная настройка оборудования под потребности пользователя." },
  { icon: IconBroom, title: "Очистка от мусора", text: "Кэш, ненужные программные файлы, временные файлы и системный мусор." },
  { icon: IconGamepad, title: "Рекомендации для игр", text: "Подсказки по настройке компьютера для конкретных игр." },
  { icon: IconShield, title: "Не нужно быть экспертом", text: "Не требуется самостоятельно разбираться во всех тонкостях Windows и железа." },
  { icon: IconGauge, title: "Бесплатный доступ", text: "Можно познакомиться с программой и оценить подход без обязательств." },
];

const HARDWARE = [
  { icon: IconCpu, title: "Процессор", text: "Нагрузка, питание, температуры и настройка работы CPU.", href: "/razgon-processora/" },
  { icon: IconGpu, title: "Видеокарта", text: "Драйверы, питание, охлаждение, лимиты и стабильность GPU.", href: "/razgon-videokarty/" },
  { icon: IconRam, title: "Оперативная память", text: "Двухканальный режим, XMP/EXPO, объём и освобождение ОЗУ.", href: "/razgon-operativnoy-pamyati/" },
  { icon: IconDisk, title: "HDD и SSD", text: "Оптимизация и ускорение работы накопителей — без разгона.", href: "/optimizaciya-hdd-ssd/" },
];

const STEPS = [
  { n: "01", title: "Перейдите на страницу Boost Net", text: "Нажмите «Скачать Boost Net» и ознакомьтесь с условиями бесплатного доступа." },
  { n: "02", title: "Установите и запустите анализ", text: "Программа проанализирует систему и покажет возможные причины низкой производительности." },
  { n: "03", title: "Изучите рекомендации", text: "Посмотрите подсказки по настройке памяти, процессора, видеокарты, накопителей и игр." },
  { n: "04", title: "Применяйте и сравнивайте", text: "Вносите изменения поэтапно и проверяйте FPS в своей игре на одной и той же сцене." },
];

const EXTRA_SLUGS = [
  "optimizaciya-windows-11",
  "uskorenie-kompyutera",
  "kak-ochistit-kompyuter-ot-musora",
  "kak-ochistit-operativnuyu-pamyat",
  "pochemu-nizkiy-fps-v-igrah",
  "kak-ubrat-foto-i-mikrofrizy-v-igrah",
  "kak-umenshit-nagruzku-na-processor",
  "kak-optimizirovat-videokartu",
  "luchshie-nastroyki-pk-dlya-igr",
  "programmy-dlya-povysheniya-fps",
];

function SectionHead({ id, eyebrow, title, text }: { id: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="mt-3 text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-white">
        {title}
      </h2>
      {text && <p className="mt-4 mb-0 text-lg leading-relaxed text-[#b9b9c6]">{text}</p>}
    </div>
  );
}

export default function HomePage() {
  const povysit = gamePages("fps-povysit");
  const uvelichit = gamePages("fps-uvelichit");

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="anim-glow pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-ember/20 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
          <div>
            <span className="eyebrow anim-up">Оптимизация ПК · Повышение FPS</span>
            <h1
              id="hero-title"
              className="anim-up anim-up-2 mt-5 text-[clamp(2.1rem,5.6vw,4rem)] leading-[1.05] font-black tracking-tight text-white"
            >
              Ускорение ПК и повышение FPS в играх с <span className="glow-text">Boost Net</span>
            </h1>
            <p className="anim-up anim-up-3 mt-6 max-w-xl text-lg leading-relaxed text-[#c4c4cf]">
              Boost Net — программа для оптимизации компьютера и настройки комплектующих. Она помогает
              проанализировать систему, найти возможные причины низкого FPS и подобрать подходящие настройки — без
              необходимости разбираться во всех тонкостях Windows и железа.
            </p>
            <div className="anim-up anim-up-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton place="home-hero" icon="download" className="w-full sm:w-auto">
                Скачать Boost Net
              </CtaButton>
              <a href="#vozmozhnosti" className="btn btn-ghost w-full sm:w-auto">
                Узнать возможности
              </a>
            </div>
            <ul className="anim-up anim-up-4 m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 text-sm text-[#b9b9c6]">
              {["Есть бесплатный доступ", "Анализ причин низкого FPS", "Память · GPU · CPU · HDD/SSD"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <IconCheck size={18} className="text-amber" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="anim-up anim-up-3 relative">
            <div className="anim-float">
              <SiteImage
                name="hero-dashboard"
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="shadow-[0_40px_120px_-30px_rgba(255,140,20,0.45)]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* ПРЕИМУЩЕСТВА */}
        <section id="vozmozhnosti" aria-labelledby="adv-title" className="pt-20">
          <SectionHead
            id="adv-title"
            eyebrow="Преимущества"
            title="Что Boost Net даёт пользователю"
            text="Главная идея — упростить оптимизацию. Вам не нужно вручную искать причины тормозов и перебирать десятки настроек: программа помогает проанализировать систему и определить возможные проблемы."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card card-hover p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber/30 bg-amber/10 text-amber">
                  <b.icon size={24} />
                </span>
                <h3 className="mt-5 mb-2 text-lg font-bold text-white">{b.title}</h3>
                <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* КАК ПОВЫСИТЬ FPS */}
        <section aria-labelledby="fps-title" className="pt-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow">Повышение FPS</span>
              <h2 id="fps-title" className="mt-3 text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-white">
                Как повысить FPS в играх
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#b9b9c6]">
                Низкий FPS почти всегда объясняется конкретным узким местом: видеокартой, процессором, памятью,
                накопителем или перегревом. Сначала нужно найти причину, затем — менять настройки Windows, игры и
                оборудования. Мы подготовили два взгляда на тему.
              </p>
              <ul className="m-0 mt-6 grid list-none gap-3 p-0">
                {[
                  { href: "/kak-povysit-fps-v-igrah/", t: "Как повысить FPS в играх", d: "Пошаговое руководство: диагностика, Windows, графика, железо." },
                  { href: "/kak-uvelichit-fps-v-igrah/", t: "Как увеличить FPS в играх", d: "Быстрые решения, сценарии для разных ПК и разбор мифов." },
                  { href: "/pochemu-nizkiy-fps-v-igrah/", t: "Почему низкий FPS", d: "12 причин и алгоритм поиска вашей." },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="card group flex items-center justify-between gap-4 p-4 sm:p-5">
                      <span>
                        <span className="block font-bold text-white">{l.t}</span>
                        <span className="mt-1 block text-sm text-muted">{l.d}</span>
                      </span>
                      <IconArrow size={20} className="shrink-0 text-amber transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <SiteImage name="fps-chart" />
          </div>
        </section>

        {/* ИГРЫ */}
        <section aria-labelledby="games-title" className="pt-24">
          <SectionHead
            id="games-title"
            eyebrow="Игры"
            title="Популярные игры: настройки и рекомендации"
            text="В каждой игре свои «тяжёлые» параметры. Для каждой подготовлено два самостоятельных материала: настройка графики и системы и диагностика причин просадок."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GAME_ORDER.map((key) => {
              const a = povysit.find((p) => p.game === key);
              const b = uvelichit.find((p) => p.game === key);
              if (!a || !b) return null;
              return (
                <article key={key} className="card card-hover overflow-hidden p-3">
                  <GameBadge game={key} className="!rounded-2xl" />
                  <div className="p-3 pt-4">
                    <h3 className="m-0 text-lg font-bold text-white">{GAMES[key].name}</h3>
                    <div className="mt-3 grid gap-2">
                      {[a, b].map((p) => (
                        <Link
                          key={p.slug}
                          href={pagePath(p.slug)}
                          className="group flex min-h-[46px] items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-amber/50 hover:text-amber-soft"
                        >
                          {p.label}
                          <IconArrow size={16} className="shrink-0 text-amber transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
            <Link href="/igry/" className="card group flex flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-amber/30 bg-amber/10 text-amber">
                <IconGamepad size={28} />
              </span>
              <span className="text-lg font-bold text-white">Все игры</span>
              <span className="text-sm text-muted">Перейти в раздел «Игры»</span>
            </Link>
          </div>
        </section>

        <div className="pt-16">
          <CtaBlock
            cta={{
              title: "Хотите получить больше FPS в любимых играх?",
              text: "Попробуйте Boost Net — программу для оптимизации компьютера, настройки комплектующих и поиска причин низкой производительности. Используйте бесплатный доступ и проверьте, какие возможности оптимизации подойдут вашей системе.",
              button: "Скачать Boost Net",
            }}
            variant="split"
            place="home-1"
            perks={[
              "Бесплатный доступ для знакомства",
              "Рекомендации для конкретных игр",
              "Оптимизация ОЗУ, GPU, CPU и накопителей",
            ]}
          />
        </div>

        {/* ОПТИМИЗАЦИЯ КОМПЬЮТЕРА / КОМПЛЕКТУЮЩИЕ */}
        <section aria-labelledby="opt-title" className="pt-16">
          <SectionHead
            id="opt-title"
            eyebrow="Оптимизация компьютера"
            title="Оптимизация и настройка комплектующих"
            text="Разгон и оптимизация — разные вещи. Процессор, видеокарту и память можно настраивать с учётом рисков, а накопители HDD и SSD — оптимизировать: «разогнать» их в привычном смысле нельзя."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE.map((h) => (
              <Link key={h.href} href={h.href} className="card group flex flex-col p-6">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-amber/30 bg-gradient-to-br from-amber/20 to-transparent text-amber">
                  <h.icon size={28} />
                </span>
                <h3 className="mt-5 mb-2 text-lg font-bold text-white">{h.title}</h3>
                <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{h.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-amber">
                  Подробнее
                  <IconArrow size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 mb-0 text-[#b9b9c6]">
            Общий план — в руководстве{" "}
            <Link href="/razgon-pk-i-optimizaciya-zheleza/" className="link-inline">
              «Разгон ПК и оптимизация железа»
            </Link>
            , а общую оптимизацию системы мы разобрали в статье{" "}
            <Link href="/uskorenie-kompyutera/" className="link-inline">
              «Как ускорить компьютер»
            </Link>
            .
          </p>
        </section>

        {/* ОЧИСТКА */}
        <section aria-labelledby="clean-title" className="pt-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <SiteImage name="ssd" className="order-last lg:order-first" />
            <div>
              <span className="eyebrow">Очистка</span>
              <h2 id="clean-title" className="mt-3 text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-white">
                Очистка компьютера от мусора
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#b9b9c6]">
                Со временем в системе накапливаются кэш, временные файлы и остатки программ. Они занимают место и
                создают лишние обращения к накопителю. Boost Net помогает привести систему в порядок.
              </p>
              <ul className="m-0 mt-5 grid list-none gap-3 p-0 text-[#d0d0da]">
                {["Очистка кэша и ненужных программных файлов", "Удаление временных файлов", "Удаление системного мусора"].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <IconCheck size={20} className="mt-0.5 shrink-0 text-amber" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 mb-0 text-[#b9b9c6]">
                Читайте также:{" "}
                <Link href="/kak-ochistit-kompyuter-ot-musora/" className="link-inline">
                  как очистить компьютер от мусора
                </Link>{" "}
                и{" "}
                <Link href="/kak-ochistit-operativnuyu-pamyat/" className="link-inline">
                  как очистить оперативную память
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ПРИЧИНЫ */}
        <section aria-labelledby="cause-title" className="pt-24">
          <SectionHead
            id="cause-title"
            eyebrow="Диагностика"
            title="Как Boost Net помогает выявлять причины низкого FPS"
            text="Низкая производительность — следствие, а не причина. Boost Net анализирует систему и помогает определить, что именно мешает: нагрузка, состояние памяти, накопитель, настройки оборудования или мусор в системе."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Видеокарта", d: "Загрузка GPU, температуры, настройки драйвера", h: "/kak-optimizirovat-videokartu/" },
              { t: "Процессор", d: "Фоновая нагрузка и настройки работы CPU", h: "/kak-umenshit-nagruzku-na-processor/" },
              { t: "Память и диск", d: "Нехватка ОЗУ, медленный или забитый накопитель", h: "/kak-ubrat-foto-i-mikrofrizy-v-igrah/" },
              { t: "Система", d: "Мусор, автозагрузка, параметры Windows", h: "/optimizaciya-windows-11/" },
            ].map((c) => (
              <Link key={c.t} href={c.h} className="card group p-6">
                <h3 className="m-0 text-lg font-bold text-white transition-colors group-hover:text-amber-soft">{c.t}</h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-muted">{c.d}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 mb-0 text-[#b9b9c6]">
            Полный перечень причин и алгоритм поиска — в статье{" "}
            <Link href="/pochemu-nizkiy-fps-v-igrah/" className="link-inline">
              «Почему низкий FPS в играх»
            </Link>
            .
          </p>
        </section>

        {/* ИНСТРУКЦИЯ */}
        <section aria-labelledby="how-title" className="pt-24">
          <SectionHead id="how-title" eyebrow="Инструкция" title="Как начать пользоваться Boost Net" />
          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="card p-6">
                <span className="glow-text text-4xl font-black">{s.n}</span>
                <h3 className="mt-3 mb-2 text-lg font-bold text-white">{s.title}</h3>
                <p className="m-0 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <CtaButton place="home-steps" icon="download">
              Перейти к скачиванию
            </CtaButton>
          </div>
        </section>

        {/* ВСЕ МАТЕРИАЛЫ */}
        <section aria-labelledby="all-title" className="pt-24">
          <SectionHead
            id="all-title"
            eyebrow="Полезные материалы"
            title="Руководства по оптимизации Windows и игровому ПК"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRA_SLUGS.map((s) => (
              <PageCard key={s} page={mustGetPage(s)} />
            ))}
          </div>
          <div className="mt-6">
            <Link href="/stati/" className="btn btn-ghost">
              Все статьи
              <IconArrow size={18} />
            </Link>
          </div>
        </section>

        <Faq items={FAQ} title="Часто задаваемые вопросы о Boost Net" />

        <CtaBlock
          cta={{
            title: "Настройте компьютер под свои задачи",
            text: "Оптимизируйте работу процессора, видеокарты, оперативной памяти и накопителей. Попробуйте Boost Net и ознакомьтесь с возможностями программы — бесплатный доступ позволит начать без обязательств.",
            button: "Перейти к скачиванию",
          }}
          variant="split"
          place="home-final"
          perks={["Бесплатный доступ", "Без обещаний «чудес» — только анализ и настройка", "Рекомендации по конкретным играм"]}
        />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Ускорение ПК и повышение FPS в играх — Boost Net",
          url: "https://boost-pc.site/",
          inLanguage: "ru-RU",
        }}
      />
    </>
  );
}
