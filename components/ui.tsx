import { ArrowIcon } from "@/components/arrow-icon";
import Image from "next/image";
import type { CSSProperties } from "react";
export function Icon({ name }: { name: string }) {
  if (name === "arrow_forward" || name === "send") {
    return <ArrowIcon className="icon" />;
  }
  if (name === "arrow_back" || name === "local_shipping") {
    const direction = name === "arrow_back" ? "left" : "right";
    return <ArrowIcon className="icon" direction={direction} />;
  }

  const symbols: Record<string, string> = {
    storefront: "▦",
    factory: "▥",
    inventory_2: "▣",
    workspace_premium: "✦",
    check: "✓",
    public: "◎",
    category: "▦",
  };
  return (
    <span className="icon" aria-hidden="true">
      {symbols[name] || "✦"}
    </span>
  );
}
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={900}
      height={900}
      className={className}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 50vw, 45vw"
      style={style}
    />
  );
}
export function Highlight({
  text,
  word = "quvonch",
}: {
  text: string;
  word?: string | string[];
}) {
  const words = Array.isArray(word) ? word : [word];
  return (
    <>
      {text
        .split(new RegExp(`(${words.join("|")})`, "gi"))
        .map((part, i) =>
          words.some((value) => part.toLowerCase() === value.toLowerCase()) ? (
            <em key={i}>{part}</em>
          ) : (
            part
          ),
        )}
    </>
  );
}
export function PageHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="page-heading">
      {eyebrow && <span className="pill">{eyebrow}</span>}
      <h1 className="u">{title}</h1>
      {body && <p>{body}</p>}
    </div>
  );
}
export function Empty({
  message = "Hozircha ma’lumot yo‘q.",
  linkLabel = "Biz bilan bog‘laning",
}: {
  message?: string;
  linkLabel?: string;
}) {
  return (
    <div className="empty">
      <span className="pill">COMFI FOODS</span>
      <p>{message}</p>
      <a href="/contact" className="btn b2">
        {linkLabel} <Icon name="arrow_forward" />
      </a>
    </div>
  );
}
