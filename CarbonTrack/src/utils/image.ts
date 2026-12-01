import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/constants/app";
import type { TFunc } from "@/i18n/types";

/** Kiểm tra ảnh trước khi upload; trả về thông báo lỗi hoặc null. */
export function validateImage(file: File, t: TFunc): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return t("community.badType", { file: file.name });
  if (file.size > MAX_IMAGE_BYTES) return t("community.tooBig", { file: file.name });
  return null;
}
