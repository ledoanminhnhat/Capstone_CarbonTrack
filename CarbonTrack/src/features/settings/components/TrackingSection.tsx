"use client";

import { FaBullseye, FaCalendarDays, FaCircleInfo } from "react-icons/fa6";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import FormField from "@/components/ui/FormField";
import { DEFAULT_YEARLY_GOAL_KG, MAX_YEARLY_GOAL_KG, MIN_YEARLY_GOAL_KG } from "@/constants/app";
import { round1 } from "@/utils/emission";
import type { UserProfile } from "@/types";
import { useTrackingSettings } from "../hooks/useTrackingSettings";
import { useI18n } from "@/i18n/I18nProvider";
import SettingsSection from "./SettingsSection";
import SettingsAside, { AsideRow, SettingsLayout } from "./SettingsAside";

const PRESETS = [1200, 1800, 2400, 3600];

/** Tab Tracking: đặt mục tiêu phát thải năm + bảng quy đổi tháng / ngày. */
export default function TrackingSection({
  profile,
  onUpdated,
}: {
  profile?: UserProfile;
  onUpdated: (p: UserProfile) => void;
}) {
  const { t } = useI18n();
  const tr = useTrackingSettings(profile, onUpdated);
  const yearly = Number(tr.yearly) || 0;

  return (
    <SettingsLayout
      main={
        <SettingsSection icon={<FaBullseye size={16} />} iconCls="text-amber-500 bg-amber-50" title={t("settings.goalTitle")}>
          <FormField label={t("settings.goalForYear")}>
            <div className="relative">
              <Input
                type="number"
                min={MIN_YEARLY_GOAL_KG}
                max={MAX_YEARLY_GOAL_KG}
                step={50}
                value={tr.yearly}
                onChange={(e) => tr.setYearly(e.target.value)}
                className="pr-24 text-lg font-semibold"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted text-sm pointer-events-none">kg CO₂e</span>
            </div>
          </FormField>

          <div>
            <p className="m-0 mb-2 text-muted text-[0.8rem] font-semibold">{t("settings.presets")}</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((v) => (
                <button
                  key={v}
                  onClick={() => tr.setYearly(String(v))}
                  className={`px-3 py-1.5 rounded-lg border text-[0.85rem] font-semibold transition-colors ${
                    yearly === v
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-line-strong text-muted hover:text-ink hover:border-brand-300"
                  }`}
                >
                  {v.toLocaleString()} kg
                  {v === DEFAULT_YEARLY_GOAL_KG && <span className="ml-1 font-normal">{t("settings.default")}</span>}
                </button>
              ))}
            </div>
          </div>

          <Alert>{tr.error}</Alert>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => profile && tr.setYearly(String(profile.yearlyGoalKg))}
              disabled={!tr.dirty || tr.saving}
            >
              {t("settings.reset")}
            </Button>
            <Button variant="gradient" size="sm" className="px-6" onClick={tr.save} disabled={tr.saving || !tr.dirty}>
              {tr.saving ? t("common.saving") : t("settings.saveGoal")}
            </Button>
          </div>
        </SettingsSection>
      }
      aside={
        <>
          <SettingsAside title={t("settings.atAGlance")} icon={<FaCalendarDays size={14} />}>
            <AsideRow label={t("settings.perYear")}>{yearly.toLocaleString()} kg</AsideRow>
            <AsideRow label={t("settings.perMonth")}>{round1(tr.monthlyPreview).toLocaleString()} kg</AsideRow>
            <AsideRow label={t("settings.perDay")}>{round1(yearly / 365).toLocaleString()} kg</AsideRow>
            <AsideRow label={t("settings.inTons")}>{(yearly / 1000).toFixed(2)} t</AsideRow>
          </SettingsAside>
          <SettingsAside title={t("settings.howUsed")} icon={<FaCircleInfo size={14} />}>
            <ul className="m-0 pl-4 text-muted text-[0.85rem] leading-relaxed flex flex-col gap-1.5">
              <li>
                <b className="text-ink">{t("settings.howRemainingBold")}</b>
                {t("settings.howRemaining")}
              </li>
              <li>{t("settings.howDashed")}</li>
              <li>{t("settings.howRed")}</li>
            </ul>
          </SettingsAside>
        </>
      }
    />
  );
}
