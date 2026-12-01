import type en from "./messages/en";

export type Lang = "en" | "vi";
export const LANGS: Lang[] = ["en", "vi"];

/** Locale cho toLocaleDateString / toLocaleString. */
export const LOCALES: Record<Lang, string> = { en: "en-US", vi: "vi-VN" };

/** Cùng cấu trúc với en.ts nhưng giá trị là string bất kỳ. */
type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };
export type Messages = DeepString<typeof en>;

/** Mọi key dạng "nav.home", "login.title"... */
type Paths<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Paths<T[K], `${P}${K}.`>;
}[keyof T & string];
export type TKey = Paths<Messages>;

export type TVars = Record<string, string | number>;
export type TFunc = (key: TKey, vars?: TVars) => string;
