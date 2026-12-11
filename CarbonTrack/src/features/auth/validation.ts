import type { TFunc } from "@/i18n/types";

export const MIN_PASSWORD_LENGTH = 6;

export function validateNewPassword(password: string, confirm: string, t: TFunc): string | null {
  if (password !== confirm) return t("validation.mismatch");
  if (password.length < MIN_PASSWORD_LENGTH) {
    return t("validation.tooShort", { min: MIN_PASSWORD_LENGTH });
  }
  return null;
}
