"use client";

import { useAsync } from "@/hooks/useAsync";
import { useInterval } from "@/hooks/useInterval";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/ConfirmDialog";
import { errorMessage } from "@/utils/error";
import type { Role } from "@/types";
import type { AdminUser } from "../types";
import { changeRole, deleteUser, getUsers } from "../services/admin.service";
import { useT } from "@/i18n/I18nProvider";

/** Admin: danh sách user, đổi role, xóa. */
export function useAdminUsers() {
  const t = useT();
  const toast = useToast();
  const confirm = useConfirm();
  const { data, setData, loading, error, reload } = useAsync<AdminUser[]>(getUsers, [], []);
  useInterval(() => reload({ silent: true }), 60_000); // cập nhật chấm online

  const replace = (u: AdminUser) => setData((prev) => (prev ?? []).map((x) => (x.id === u.id ? u : x)));

  const setRole = async (u: AdminUser, role: Role) => {
    try {
      replace(await changeRole(u.id, role));
      toast.success(t("admin.roleChanged", { name: u.name, role: role === "ADMIN" ? t("admin.roleAdmin") : t("admin.roleUser") }));
    } catch (e) {
      toast.error(errorMessage(e, t("admin.roleFailed")));
    }
  };

  const remove = async (u: AdminUser) => {
    const ok = await confirm({
      title: t("admin.deleteTitle", { name: u.name }),
      message: t("admin.deleteMessage"),
      confirmText: t("admin.deleteUser"),
      danger: true,
    });
    if (!ok) return;
    try {
      await deleteUser(u.id);
      setData((prev) => (prev ?? []).filter((x) => x.id !== u.id));
      toast.success(t("admin.deleted", { name: u.name }));
    } catch (e) {
      toast.error(errorMessage(e, t("admin.deleteFailed")));
    }
  };

  return { users: data ?? [], loading, error, setRole, remove };
}
