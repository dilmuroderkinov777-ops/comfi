"use client";
import { ArrowIcon } from "@/components/arrow-icon";
import { useTranslations } from "@/components/locale-provider";

import { useEffect, useRef, useState } from "react";
import { Photo, Icon, Highlight } from "./ui";
type Brand = {
  id: string;
  name: string;
  slug: string;
  heroImage: string;
  imageAlt: string;
  shortDescription: string;
};
type ProductVisual = {
  id: string;
  name: string;
  featuredImage: string;
  imageAlt: string;
};
export function HeroStage({ products }: { products: ProductVisual[] }) {
  const t = useTranslations();
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      paused ||
      products.length < 2 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % products.length),
      4200,
    );
    return () => clearInterval(timer);
  }, [paused, products.length]);
  if (!products.length)
    return (
      <div className="stage empty-stage">
        <b className="u">
          COMFI
          <br />
          FOODS
        </b>
      </div>
    );
  const satelliteOffsets =
    products.length > 6 ? [1, 3, 6] : [1, 2, 3].slice(0, products.length - 1);
  return (
    <div
      ref={stage}
      className="stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        stage.current?.style.setProperty("--px", "0");
        stage.current?.style.setProperty("--py", "0");
      }}
      onMouseMove={(e) => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        stage.current?.style.setProperty(
          "--px",
          String(((e.clientX - r.left) / r.width - 0.5) * 2),
        );
        stage.current?.style.setProperty(
          "--py",
          String(((e.clientY - r.top) / r.height - 0.5) * 2),
        );
      }}
    >
      <div className="main">
        {products.map((p, i) => (
          <Photo
            key={p.id}
            src={p.featuredImage}
            alt={p.imageAlt || p.name}
            priority={i === 0}
            className={index === i ? "on" : ""}
          />
        ))}
      </div>
      {satelliteOffsets.map((offset, i) => (
        <div key={i} className={`sat sat-${i}`}>
          <div className="si">
            <Photo
              src={products[(index + offset) % products.length].featuredImage}
              alt={t("")}
            />
          </div>
        </div>
      ))}
      <div className="dots">
        {products.map((p, i) => (
          <button
            key={p.id}
            className={i === index ? "on" : ""}
            onClick={() => setIndex(i)}
            aria-label={t("{name} tasvirini ko‘rsatish", { name: p.name })}
            aria-pressed={i === index}
          />
        ))}
      </div>
    </div>
  );
}
export function BrandAccordion({ brands }: { brands: Brand[] }) {
  const t = useTranslations();
  const [active, setActive] = useState(0);
  return (
    <div className="acc">
      {brands.map((brand, index) => {
        const isOtherBrands = brand.slug === "comfi";
        const name = isOtherBrands ? t("Boshqa brendlar") : brand.name;
        const isActive = active === index;

        return (
          <article
            key={brand.id}
            className={`pn ${isActive ? "on" : ""}`}
            onMouseEnter={() => {
              if (window.innerWidth > 1000) setActive(index);
            }}
          >
            {isOtherBrands ? (
              <span className="u brand-panel-title" aria-hidden="true">
                {name}
              </span>
            ) : (
              <Photo src={brand.heroImage} alt={brand.imageAlt} />
            )}
            <button
              className="accordion-trigger"
              onClick={() => setActive(index)}
              aria-expanded={isActive}
              aria-controls={`brand-panel-${brand.id}`}
              aria-label={isOtherBrands ? name : t("{name} haqida", { name })}
            >
              <span className="no">{String(index + 1).padStart(2, "0")}</span>
              <span className="vt">{name}</span>
            </button>
            <div
              id={`brand-panel-${brand.id}`}
              className="pi"
              inert={!isActive}
            >
              <a href={`/brands/${brand.slug}`} className="btn">
                {t("Brend bilan tanishing")}
                <Icon name="arrow_forward" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function ProductCarousel({ children }: { children: React.ReactNode }) {
  const t = useTranslations();
  const slider = useRef<HTMLDivElement>(null);
  function scrollProduct(direction: -1 | 1) {
    const track = slider.current;
    const card = track?.querySelector<HTMLElement>(".pc");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
      <div className="head">
        <div>
          <h2 className="u">
            <Highlight
              text={t("Hozirgi trenddagi mahsulotlar")}
              word={t("trenddagi")}
            />
          </h2>
        </div>
        <div className="ctl">
          <button
            aria-label={t("Oldingi mahsulotlar")}
            onClick={() => scrollProduct(-1)}
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            aria-label={t("Keyingi mahsulotlar")}
            onClick={() => scrollProduct(1)}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
      <div className="sl" ref={slider}>
        {children}
      </div>
    </>
  );
}
