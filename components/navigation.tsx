"use client";
import { ArrowIcon, ArrowLabel } from "@/components/arrow-icon";
import { useLocale, useTranslations } from "@/components/locale-provider";
import { locales, LOCALE_COOKIE } from "@/lib/i18n";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navigation } from "@/lib/navigation";
export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const [open, setOpen] = useState(false),
    [hash, setHash] = useState(""),
    pathname = usePathname();
  const trigger = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menu.current?.querySelector<HTMLAnchorElement>("a");
    first?.focus();
    const keyboard = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
      if (e.key === "Tab") {
        const items = Array.from(
          menu.current?.querySelectorAll<HTMLAnchorElement>("a") || [],
        );
        const last = items.at(-1);
        if (e.shiftKey && document.activeElement === items[0]) {
          e.preventDefault();
          trigger.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          trigger.current?.focus();
        } else if (document.activeElement === trigger.current) {
          e.preventDefault();
          (e.shiftKey ? last : items[0])?.focus();
        }
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", keyboard);
    };
  }, [open]);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);
  function currentItem(href: string): "page" | "location" | undefined {
    const [path, fragment] = href.split("#");
    if (pathname !== path) return;
    if (fragment) return hash === `#${fragment}` ? "location" : undefined;
    if (path === "/" && hash === "#about") return;
    return "page";
  }
  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const [path, fragment] = href.split("#");
    setHash(fragment ? `#${fragment}` : "");
    setOpen(false);
    if (fragment && path === pathname) {
      const target = document.getElementById(fragment);
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== `#${fragment}`)
        window.history.pushState(null, "", href);
      requestAnimationFrame(() =>
        target.scrollIntoView({
          block: "start",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }),
      );
    }
  }
  return (
    <header className="hd">
      <div className="nav">
        <a
          className="logo"
          href="/"
          aria-label={t("COMFI FOODS bosh sahifa")}
        >
          <Image
            src="/images/comfi-wordmark.svg"
            width={132}
            height={32}
            alt={t("COMFI")}
            priority
            unoptimized
          />
        </a>
        <nav className="links" aria-label={t("Asosiy navigatsiya")}>
          {navigation.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={currentItem(href)}
              onClick={(event) => navigate(event, href)}
            >
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="nr">
          <div className="lang" aria-label={t("Til")}>
            {locales.map((language) => (
              <button
                key={language}
                type="button"
                lang={language}
                aria-label={
                  { uz: "O‘zbekcha", ru: "Русский", en: "English" }[language]
                }
                aria-pressed={locale === language}
                onClick={() => {
                  if (language === locale) return;
                  document.cookie = `${LOCALE_COOKIE}=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
                  window.location.reload();
                }}
              >
                {language.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="btn" href="/partners">
            <ArrowLabel>{t("Hamkorlik ↗")}</ArrowLabel>
          </a>
          <button
            ref={trigger}
            className="menu-trigger"
            aria-label={t(open ? "Menyuni yopish" : "Menyuni ochish")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="mobile-menu" ref={menu}>
          <nav aria-label={t("Mobil navigatsiya")}>
            {navigation.map(([href, label], i) => (
              <a
                style={{ animationDelay: `${i * 25}ms` }}
                key={href}
                href={href}
                aria-current={currentItem(href)}
                onClick={(event) => navigate(event, href)}
              >
                {t(label)}
                <ArrowIcon />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
