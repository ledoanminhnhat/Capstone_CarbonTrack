"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./messages/en";
import vi from "./messages/vi";
import { LOCALES, type Lang, type Messages, type TFunc, type TVars } from "./types";

export const LANG_STORAGE_KEY = "ct_lang";
const DICTS: Record<Lang, Messages> = { en, vi };

interface I18nApi {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: TFunc;
  /**
   * Dịch key ghép động (vd `category.${value}` với value lấy từ API).
   * Không có bản dịch -> trả về fallback (thường là chính giá trị gốc).
   */
  tDyn: (key: string, fallback: string, vars?: TVars) => string;
  /** "en-US" / "vi-VN" để format ngày, số. */
  locale: string;
}

const I18nContext = createContext<I18nApi | null>(null);

/** Ngôn ngữ hiện tại cho code ngoài React (service, utils). Provider cập nhật biến này. */
let currentLang: Lang = "en";

function lookup(dict: Messages, key: string): string | undefined {
  let cur: unknown = dict;
  for (const part of key.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return typeof cur === "string" ? cur : undefined;
}

function format(s: string, vars?: TVars) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}

/**
 * Dịch ngoài component React (vd thông báo lỗi trong service).
 * Trong component thì dùng useT() để tự render lại khi đổi ngôn ngữ.
 */
export const tStatic: TFunc = (key, vars) => format(lookup(DICTS[currentLang], key) ?? lookup(en, key) ?? key, vars);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Render đầu luôn là "en" để khớp với HTML từ server, đọc lựa chọn đã lưu sau khi mount.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const v = localStorage.getItem(LANG_STORAGE_KEY);
      if (v === "en" || v === "vi") setLangState(v);
    } catch {
      /* localStorage bị chặn */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    currentLang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* bỏ qua */
    }
  }, []);

  const t = useCallback<TFunc>(
    // thiếu bản dịch -> dùng tiếng Anh -> cuối cùng hiện luôn key để dễ phát hiện
    (key, vars) => format(lookup(DICTS[lang], key) ?? lookup(en, key) ?? key, vars),
    [lang]
  );

  const tDyn = useCallback(
    (key: string, fallback: string, vars?: TVars) => format(lookup(DICTS[lang], key) ?? lookup(en, key) ?? fallback, vars),
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t, tDyn, locale: LOCALES[lang] }), [lang, setLang, t, tDyn]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nApi {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Viết tắt: const t = useT(); t("nav.home") */
export const useT = () => useI18n().t;
