import { render } from "@testing-library/react";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { PerspectiveProvider } from "@/components/perspective/perspective-provider";
import { getDictionary } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

/** Client components read their labels from the locale context, so tests must provide one. */
export function renderWithProviders(ui: React.ReactNode, locale: Locale = "ru") {
  return render(
    <LocaleProvider locale={locale} dict={getDictionary(locale)}>
      <PerspectiveProvider>{ui}</PerspectiveProvider>
    </LocaleProvider>,
  );
}
