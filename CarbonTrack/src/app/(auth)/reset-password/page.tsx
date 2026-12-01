"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaArrowLeft, FaCircleCheck, FaLock, FaTriangleExclamation } from "react-icons/fa6";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { useAsync } from "@/hooks/useAsync";
import { errorMessage } from "@/utils/error";
import { MIN_PASSWORD_LENGTH, validateNewPassword } from "@/features/auth/validation";
import { resetPassword, validateResetToken } from "@/features/auth/services/auth.service";
import { useT } from "@/i18n/I18nProvider";

/** Đặt lại mật khẩu từ link trong email (/reset-password?token=...). */
export default function ResetPasswordPage() {
  const t = useT();
  // useSearchParams cần nằm trong Suspense (Next.js App Router)
  return (
    <Suspense fallback={<p className="text-muted">{t("reset.loading")}</p>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const t = useT();
  const token = useSearchParams().get("token") ?? "";
  // kiểm tra link trước để báo sớm nếu đã hết hạn / đã dùng
  const check = useAsync(() => (token ? validateResetToken(token) : Promise.reject(new Error("missing"))), [token]);

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const invalid = validateNewPassword(password, confirm, t);
    if (invalid) {
      setError(invalid);
      return;
    }
    setLoading(true);
    setError("");
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(errorMessage(err, t("reset.failed")));
    } finally {
      setLoading(false);
    }
  };

  if (check.loading) return <p className="text-muted">{t("reset.checking")}</p>;

  if (done) {
    return (
      <div className="w-full">
        <div className="w-14 h-14 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mb-5">
          <FaCircleCheck size={24} />
        </div>
        <h1 className="text-3xl font-extrabold text-ink mb-2">{t("reset.doneTitle")}</h1>
        <p className="text-muted mb-8">{t("reset.doneText")}</p>
        <Link href="/login">
          <Button variant="gradient" size="full">
            {t("reset.goToLogin")}
          </Button>
        </Link>
      </div>
    );
  }

  if (check.error) {
    return (
      <div className="w-full">
        <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-5">
          <FaTriangleExclamation size={22} />
        </div>
        <h1 className="text-3xl font-extrabold text-ink mb-2">{t("reset.expiredTitle")}</h1>
        <p className="text-muted mb-8">
          {t("reset.expiredText")}
        </p>
        <Link href="/forgot-password">
          <Button variant="gradient" size="full">
            {t("reset.requestNew")}
          </Button>
        </Link>
        <BackToLogin />
      </div>
    );
  }

  return (
    <div className="w-full">
      <h1 className="text-3xl font-extrabold text-ink mb-1 flex items-center gap-3">
        {t("reset.title")} <FaLock className="text-amber-400" size={22} />
      </h1>
      <p className="text-muted mb-8">{t("reset.minLength", { min: MIN_PASSWORD_LENGTH })}</p>

      <form className="flex flex-col" onSubmit={submit}>
        <label className="text-sm font-medium text-ink mb-1">{t("reset.newPassword")}</label>
        <div className="mb-4">
          <PasswordInput
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
          />
        </div>

        <label className="text-sm font-medium text-ink mb-1">{t("reset.confirmNew")}</label>
        <div className="mb-5">
          <PasswordInput
            placeholder="••••••••"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        <Alert className="mb-3">{error}</Alert>

        <Button type="submit" variant="gradient" size="full" disabled={loading}>
          {loading ? t("reset.saving") : t("reset.submit")}
        </Button>
      </form>

      <BackToLogin />
    </div>
  );
}

function BackToLogin() {
  const t = useT();
  return (
    <p className="text-center mt-8 text-sm">
      <Link href="/login" className="text-brand-600 font-semibold hover:underline inline-flex items-center gap-1.5">
        <FaArrowLeft size={12} /> {t("forgot.backToLogin")}
      </Link>
    </p>
  );
}
