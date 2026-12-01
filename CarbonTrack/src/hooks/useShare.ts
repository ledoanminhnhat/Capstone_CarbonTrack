"use client";

import { useCallback } from "react";
import { useToast } from "@/components/ui/Toast";
import { useT } from "@/i18n/I18nProvider";

/**
 * Chia sẻ 1 link: điện thoại mở share sheet, máy tính copy link + toast.
 * Trả về true nếu đã chia sẻ / copy, false nếu người dùng hủy.
 */
export function useShare() {
  const t = useT();
  const toast = useToast();
  return useCallback(
    async (url: string, title?: string): Promise<boolean> => {
      try {
        if (navigator.share) {
          await navigator.share({ title, url });
        } else {
          await navigator.clipboard.writeText(url);
          toast.success(t("ui.linkCopied"));
        }
        return true;
      } catch {
        return false; // người dùng hủy
      }
    },
    [toast, t]
  );
}
