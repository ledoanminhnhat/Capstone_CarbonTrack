"use client";

import { useI18n } from "./I18nProvider";
import { LANGS } from "./types";

/** Nút gạt nhỏ EN | VI. */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="radiogroup"
      aria-label={t("common.language")}
      className={`inline-flex rounded-lg border border-line-strong bg-surface p-0.5 text-xs font-bold ${className}`}
    >
      {LANGS.map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLang(l)}
            className={`px-2.5 py-1 rounded-md uppercase transition-colors ${
              active ? "bg-brand-500 text-white" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
