export type CtaButton =
  | "Скачать Boost Net"
  | "Попробовать бесплатно"
  | "Перейти к скачиванию"
  | "Оптимизировать компьютер"
  | "Узнать возможности Boost Net";

export type CtaSpec = {
  title: string;
  text: string;
  button: CtaButton;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "note"; tone: "info" | "warn" | "tip"; title: string; text: string }
  | { type: "cta"; cta: CtaSpec };

export type Section = {
  id: string;
  h2: string;
  blocks: Block[];
};

export type FaqItem = { q: string; a: string };

export type ImageKey =
  | "hero-dashboard"
  | "gaming-pc"
  | "gpu"
  | "cpu"
  | "ram"
  | "ssd"
  | "fps-chart"
  | "gaming-setup";

export type PageGroup =
  | "fps-povysit"
  | "fps-uvelichit"
  | "hardware"
  | "extra"
  | "trust";

export type GameKey = "cs2" | "gta5" | "dota2" | "pubg" | "rust";

export type PageData = {
  slug: string;
  group: PageGroup;
  /** Короткое название для ссылок, карточек и хлебных крошек */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  eyebrow: string;
  image?: ImageKey;
  imageAlt?: string;
  game?: GameKey;
  /** Дата последнего обновления (ISO) */
  updated?: string;
  sections: Section[];
  faq: FaqItem[];
  /** Слаги связанных страниц для блока перелинковки */
  related: string[];
  /** Рекламный блок в середине статьи */
  ctaMid?: CtaSpec;
  /** Финальный рекламный блок */
  ctaEnd: CtaSpec;
  /** Служебные страницы — без Article-разметки */
  isTrust?: boolean;
  noindex?: boolean;
};

/** Дополнительные разделы, которые встраиваются в уже описанную страницу */
export type Extension = {
  slug: string;
  /** id раздела, перед которым вставить новые разделы (по умолчанию — «boost-net», иначе в конец) */
  before?: string;
  sections: Section[];
  faq?: FaqItem[];
};
