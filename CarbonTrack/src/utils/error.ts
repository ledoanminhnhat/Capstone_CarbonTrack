import { tStatic } from "@/i18n/I18nProvider";
export const errorMessage = (e: unknown, fallback = tStatic("ui.somethingWrong")) =>
  e instanceof Error && e.message ? e.message : fallback;
