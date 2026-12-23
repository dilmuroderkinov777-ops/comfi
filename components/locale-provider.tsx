"use client";
import { createContext, useContext } from "react";
import { translator, type Locale } from "@/lib/i18n";
const LocaleContext = createContext<Locale>("uz");
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}
export const useLocale = () => useContext(LocaleContext);
export function useTranslations() {
  return translator(useLocale());
}
