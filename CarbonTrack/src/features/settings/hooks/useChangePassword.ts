"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { errorMessage } from "@/utils/error";
import { changePassword } from "@/services/user.service";
import { validateNewPassword } from "@/features/auth/validation";
import { useT } from "@/i18n/I18nProvider";

/** hasPassword = false → đặt mật khẩu lần đầu (tài khoản Google), không cần mật khẩu hiện tại. */
export function useChangePassword(hasPassword: boolean, onPasswordSet?: () => void) {
  const t = useT();
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    const invalid = validateNewPassword(next, confirm, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError("");
    setSaving(true);
    try {
      await changePassword(hasPassword ? current : "", next);
      setCurrent("");
      setNext("");
      setConfirm("");
      toast.success(hasPassword ? t("settings.passwordChanged") : t("settings.passwordSet"));
      if (!hasPassword) onPasswordSet?.();
    } catch (e) {
      setError(errorMessage(e, t("settings.changeFailed")));
    } finally {
      setSaving(false);
    }
  };

  return { current, setCurrent, next, setNext, confirm, setConfirm, error, saving, submit };
}
