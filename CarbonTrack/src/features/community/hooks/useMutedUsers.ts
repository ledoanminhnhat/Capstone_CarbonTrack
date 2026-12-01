"use client";

import { useAsync } from "@/hooks/useAsync";
import { useInterval } from "@/hooks/useInterval";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/ConfirmDialog";
import { errorMessage } from "@/utils/error";
import type { Author } from "../types";
import { getMutedUsers, muteUser, unmuteUser } from "../services/community.service";
import { useT } from "@/i18n/I18nProvider";

/** Danh sách người đã ẩn + ẩn / bỏ ẩn. Trả về true nếu thao tác thành công. */
export function useMutedUsers() {
  const t = useT();
  const toast = useToast();
  const confirm = useConfirm();
  const { data, setData, reload } = useAsync<Author[]>(getMutedUsers, [], []);
  useInterval(() => reload({ silent: true }), 60_000); // cập nhật chấm online

  const mute = async (author: Author): Promise<boolean> => {
    const ok = await confirm({
      title: t("community.hideTitle", { name: author.name }),
      message: t("community.hideMessage"),
      confirmText: t("community.hideUser"),
    });
    if (!ok) return false;
    try {
      await muteUser(author.id);
      setData((prev) => [...(prev ?? []), author]);
      toast.success(t("community.hidden", { name: author.name }));
      return true;
    } catch (e) {
      toast.error(errorMessage(e, t("community.hideFailed")));
      return false;
    }
  };

  const unmute = async (author: Author): Promise<boolean> => {
    try {
      await unmuteUser(author.id);
      setData((prev) => (prev ?? []).filter((m) => m.id !== author.id));
      toast.success(t("community.visibleAgain", { name: author.name }));
      return true;
    } catch (e) {
      toast.error(errorMessage(e, t("community.failed")));
      return false;
    }
  };

  return { muted: data ?? [], mute, unmute };
}
