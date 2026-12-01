"use client";

import { FaLock, FaShieldHalved, FaCircleCheck, FaRegCircle } from "react-icons/fa6";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import FormField from "@/components/ui/FormField";
import { MIN_PASSWORD_LENGTH } from "@/features/auth/validation";
import { useChangePassword } from "../hooks/useChangePassword";
import SettingsSection from "./SettingsSection";
import SettingsAside, { SettingsLayout } from "./SettingsAside";
import { useT } from "@/i18n/I18nProvider";

function Check({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className={`flex items-center gap-2 text-[0.88rem] ${ok ? "text-emerald-600" : "text-muted"}`}>
      {ok ? <FaCircleCheck size={14} /> : <FaRegCircle size={14} />}
      {children}
    </li>
  );
}

/**
 * Tab Password: form đổi mật khẩu + yêu cầu mật khẩu (tick theo thời gian thực).
 * Tài khoản tạo bằng Google (hasPassword = false): form "Set password" — không có ô mật khẩu hiện tại.
 */
export default function ChangePasswordSection({
  hasPassword,
  onPasswordSet,
}: {
  hasPassword: boolean;
  onPasswordSet?: () => void;
}) {
  const t = useT();
  const f = useChangePassword(hasPassword, onPasswordSet);
  const longEnough = f.next.length >= MIN_PASSWORD_LENGTH;
  const matches = !!f.next && f.next === f.confirm;
  const different = !hasPassword || (!!f.next && f.next !== f.current);
  const canSubmit = (!hasPassword || !!f.current) && longEnough && matches && different && !f.saving;

  return (
    <SettingsLayout
      main={
        <SettingsSection icon={<FaLock size={16} />} iconCls="text-sky-600 bg-sky-50" title={hasPassword ? t("settings.changePassword") : t("settings.setPasswordTitle")}>
          {hasPassword ? (
            <FormField label={t("settings.currentPassword")}>
              <PasswordInput value={f.current} onChange={(e) => f.setCurrent(e.target.value)} autoComplete="current-password" />
            </FormField>
          ) : (
            <Alert tone="info">
              {t("settings.googleNoPassword")}
            </Alert>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label={t("settings.newPassword")}>
              <PasswordInput value={f.next} onChange={(e) => f.setNext(e.target.value)} autoComplete="new-password" />
            </FormField>
            <FormField label={t("settings.confirmNew")}>
              <PasswordInput value={f.confirm} onChange={(e) => f.setConfirm(e.target.value)} autoComplete="new-password" />
            </FormField>
          </div>
          <Alert>{f.error}</Alert>
          <div className="flex justify-end">
            <Button variant="gradient" size="sm" className="px-6" onClick={f.submit} disabled={!canSubmit}>
              {f.saving ? t("common.saving") : hasPassword ? t("settings.changePasswordBtn") : t("settings.setPasswordBtn")}
            </Button>
          </div>
        </SettingsSection>
      }
      aside={
        <SettingsAside title={t("settings.requirements")} icon={<FaShieldHalved size={14} />}>
          <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
            <Check ok={longEnough}>{t("settings.reqLength", { min: MIN_PASSWORD_LENGTH })}</Check>
            <Check ok={matches}>{t("settings.reqMatch")}</Check>
            {hasPassword && <Check ok={different}>{t("settings.reqDifferent")}</Check>}
          </ul>
          <p className="m-0 mt-4 pt-4 border-t border-line text-muted text-xs leading-relaxed">
            {t("settings.tip")} {hasPassword ? t("settings.tipChanged") : t("settings.tipGoogle")}
          </p>
        </SettingsAside>
      }
    />
  );
}
