import type { GameKey } from "@/content/types";

export const GAMES: Record<
  GameKey,
  { name: string; short: string; genre: string; hue: string; hue2: string; pattern: "cross" | "road" | "hex" | "circle" | "tri" }
> = {
  cs2: { name: "Counter-Strike 2", short: "CS2", genre: "Соревновательный шутер", hue: "#ffb020", hue2: "#ff7a1a", pattern: "cross" },
  gta5: { name: "GTA 5", short: "GTA 5", genre: "Открытый мир", hue: "#ffd27a", hue2: "#f59e0b", pattern: "road" },
  dota2: { name: "Dota 2", short: "DOTA 2", genre: "MOBA", hue: "#ff8a3d", hue2: "#e5531a", pattern: "hex" },
  pubg: { name: "PUBG: Battlegrounds", short: "PUBG", genre: "Battle Royale", hue: "#ffc24a", hue2: "#d98a12", pattern: "circle" },
  rust: { name: "Rust", short: "RUST", genre: "Выживание", hue: "#ff9442", hue2: "#c2410c", pattern: "tri" },
};

function Pattern({ kind }: { kind: "cross" | "road" | "hex" | "circle" | "tri" }) {
  const stroke = "rgba(255,255,255,0.16)";
  switch (kind) {
    case "cross":
      return (
        <g stroke={stroke} fill="none" strokeWidth="1.5">
          <circle cx="300" cy="90" r="46" />
          <circle cx="300" cy="90" r="70" opacity="0.5" />
          <path d="M300 20v50M300 110v50M230 90h50M320 90h50" />
        </g>
      );
    case "road":
      return (
        <g stroke={stroke} fill="none" strokeWidth="1.5">
          <path d="M180 190 260 20M320 190 290 20M250 190 275 20" />
          <path d="M20 150c80-30 140 10 220-20s120-10 160-40" opacity="0.6" />
        </g>
      );
    case "hex":
      return (
        <g stroke={stroke} fill="none" strokeWidth="1.5">
          <path d="m300 30 44 25v50l-44 25-44-25V55l44-25Z" />
          <path d="m300 55 22 12.5v25L300 105l-22-12.5v-25L300 55Z" opacity="0.6" />
          <path d="m350 110 30 17v34l-30 17-30-17v-34l30-17Z" opacity="0.4" />
        </g>
      );
    case "circle":
      return (
        <g stroke={stroke} fill="none" strokeWidth="1.5">
          <circle cx="290" cy="95" r="80" />
          <circle cx="290" cy="95" r="52" opacity="0.6" />
          <circle cx="290" cy="95" r="24" opacity="0.4" />
          <path d="M290 5v30M290 155v30M200 95h30M350 95h30" />
        </g>
      );
    case "tri":
      return (
        <g stroke={stroke} fill="none" strokeWidth="1.5">
          <path d="m300 25 70 120H230L300 25Z" />
          <path d="m300 60 40 70h-80l40-70Z" opacity="0.5" />
          <path d="M20 170h360" opacity="0.4" />
        </g>
      );
  }
}

/**
 * Оригинальная иллюстрация-обложка для страницы игры.
 * Не использует логотипы, скриншоты и фирменные элементы правообладателей.
 */
export function GameBadge({ game, className = "" }: { game: GameKey; className?: string }) {
  const g = GAMES[game];
  const id = `gb-${game}`;
  return (
    <div
      role="img"
      aria-label={`Иллюстрация к материалу об оптимизации ${g.name}`}
      className={`relative aspect-video overflow-hidden rounded-3xl border border-line bg-graphite ${className}`}
    >
      <svg viewBox="0 0 400 225" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#15151a" />
            <stop offset="1" stopColor="#09090c" />
          </linearGradient>
          <radialGradient id={`${id}-b`} cx="0.82" cy="0.25" r="0.7">
            <stop offset="0" stopColor={g.hue} stopOpacity="0.55" />
            <stop offset="0.6" stopColor={g.hue2} stopOpacity="0.12" />
            <stop offset="1" stopColor={g.hue2} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="225" fill={`url(#${id}-a)`} />
        <rect width="400" height="225" fill={`url(#${id}-b)`} />
        <g opacity="0.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M0 ${i * 28}H400`} stroke="rgba(255,255,255,0.04)" />
          ))}
        </g>
        <Pattern kind={g.pattern} />
        <path d="M0 200 60 170l50 18 70-40 60 22 70-50 90 28v77H0Z" fill={g.hue} opacity="0.1" />
        <polyline points="0,195 50,178 100,186 150,150 200,160 250,120 300,132 350,96 400,108" fill="none" stroke={g.hue} strokeWidth="2.2" strokeLinejoin="round" opacity="0.9" />
      </svg>
      <div className="absolute bottom-0 left-0 p-5 sm:p-6">
        <p className="m-0 text-[0.7rem] font-semibold tracking-[0.18em] text-amber uppercase">{g.genre}</p>
        <p className="m-0 mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl">{g.short}</p>
      </div>
    </div>
  );
}
