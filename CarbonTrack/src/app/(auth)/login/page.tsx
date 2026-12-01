"use client";

import Link from "next/link";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import SocialLogin from "@/features/auth/components/SocialLogin";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import { FaHand } from "react-icons/fa6";
import { useT } from "@/i18n/I18nProvider";

export default function LoginPage() {
  const t = useT();
  const f = useLoginForm();

  return (
    <div className="w-full">
      <h1 className="text-3xl font-extrabold text-ink mb-1 flex items-center gap-3">
        {t("login.title")} <FaHand className="text-amber-400" size={26} />
      </h1>
      <p className="text-muted mb-8">{t("login.subtitle")}</p>

      <form className="flex flex-col" onSubmit={f.submit}>
        <label className="text-sm font-medium text-ink mb-1">{t("common.email")}</label>
        <div className="mb-4">
          <Input
            type="email"
            placeholder="you@example.com"
            value={f.email}
            onChange={(e) => f.setEmail(e.target.value)}
            required
          />
        </div>

        <label className="text-sm font-medium text-ink mb-1">{t("common.password")}</label>
        <div className="mb-3">
          <PasswordInput
            placeholder="••••••••"
            value={f.password}
            onChange={(e) => f.setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center justify-between mb-5 text-sm">
          <label className="flex items-center gap-2 cursor-pointer text-muted select-none">
            <input
              type="checkbox"
              checked={f.remember}
              onChange={(e) => f.setRemember(e.target.checked)}
              className="w-4 h-4 accent-brand-600"
            />
            {t("login.rememberMe")}
          </label>
          <Link href="/forgot-password" className="text-brand-600 font-medium hover:underline">
            {t("login.forgotPassword")}
          </Link>
        </div>

        <Alert className="mb-3">{f.error}</Alert>

        <Button type="submit" variant="gradient" size="full" disabled={f.loading}>
          {f.loading ? t("login.submitting") : t("login.submit")}
        </Button>
      </form>

      <SocialLogin label={t("login.google")} />

      <p className="text-center mt-8 text-sm text-muted">
        {t("login.noAccount")}{" "}
        <Link href="/register" className="text-brand-600 font-semibold hover:underline">
          {t("login.register")}
        </Link>
      </p>
    </div>
  );
}
