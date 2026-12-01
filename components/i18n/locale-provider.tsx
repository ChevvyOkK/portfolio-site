"use client";

import { createContext, useContext, useMemo } from "react";
import type { Content } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type LocaleContextValue = { locale: Locale; content: Content };

const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Carries the active locale and its content to client components without prop drilling. */
export function LocaleProvider({
  locale,
  content,
  children,
}: LocaleContextValue & { children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, content }), [locale, content]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocaleContext must be used within a LocaleProvider");
  return context;
}
