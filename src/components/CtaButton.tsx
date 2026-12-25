import { SITE } from "@/lib/site";
import { IconArrow, IconDownload } from "./Icons";

type Props = {
  children: string;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  icon?: "download" | "arrow" | "none";
  className?: string;
  /** Метка места размещения кнопки — для целей аналитики */
  place?: string;
};

/** Единая кнопка для всех CTA: всегда ведёт на https://boost-pc.site/site */
export function CtaButton({
  children,
  variant = "primary",
  size = "md",
  icon = "arrow",
  className = "",
  place = "cta",
}: Props) {
  return (
    <a
      href={SITE.downloadUrl}
      rel="noopener"
      data-cta={place}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${
        size === "sm" ? "btn-sm" : ""
      } ${className}`}
    >
      {icon === "download" && <IconDownload size={20} />}
      <span>{children}</span>
      {icon === "arrow" && <IconArrow size={18} />}
    </a>
  );
}
