import Image from "next/image";
import type { ImageKey } from "@/content/types";

export const IMAGE_ALT: Record<ImageKey, string> = {
  "hero-dashboard": "Панель мониторинга производительности ПК в тёмной теме с янтарными акцентами",
  "gaming-pc": "Игровой компьютер с подсветкой внутри корпуса",
  gpu: "Видеокарта с тремя вентиляторами крупным планом",
  cpu: "Процессор в сокете материнской платы",
  ram: "Модули оперативной памяти DDR5 с радиаторами",
  ssd: "NVMe SSD и жёсткий диск HDD",
  "fps-chart": "Абстрактный график частоты кадров",
  "gaming-setup": "Игровое рабочее место с монитором, клавиатурой и мышью",
};

type Props = {
  name: ImageKey;
  alt?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

/** 16:9 изображение. Ниже первого экрана — lazy-loading (по умолчанию). */
export function SiteImage({
  name,
  alt,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 560px, 100vw",
}: Props) {
  return (
    <div className={`relative aspect-video overflow-hidden rounded-3xl border border-line bg-graphite ${className}`}>
      <Image
        src={`/images/${name}.jpg`}
        alt={alt ?? IMAGE_ALT[name]}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
    </div>
  );
}
