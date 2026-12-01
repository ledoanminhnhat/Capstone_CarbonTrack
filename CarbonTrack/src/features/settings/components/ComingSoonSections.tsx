"use client";

import { FaBell, FaEnvelope, FaTrophy, FaBolt } from "react-icons/fa6";
import type { TKey } from "@/i18n/types";
import Badge from "@/components/ui/Badge";
import SettingsSection from "./SettingsSection";
import { useT } from "@/i18n/I18nProvider";


const REMINDERS: { label: TKey; hint: TKey; icon: React.ReactNode; on: boolean }[] = [
  { label: "settings.remDaily", hint: "settings.remDailyHint", icon: <FaBell size={14} />, on: true },
  { label: "settings.remCompleted", hint: "settings.remCompletedHint", icon: <FaTrophy size={14} />, on: false },
  { label: "settings.remNew", hint: "settings.remNewHint", icon: <FaBolt size={14} />, on: false },
  { label: "settings.remWeekly", hint: "settings.remWeeklyHint", icon: <FaEnvelope size={14} />, on: false },
];

/** Công tắc dạng toggle (chỉ hiển thị). */
function Switch({ on }: { on: boolean }) {
  return (
    <span className={`w-10 h-6 rounded-full p-0.5 flex transition-colors ${on ? "bg-brand-500 justify-end" : "bg-line-strong"}`}>
      <span className="w-5 h-5 rounded-full bg-white shadow" />
    </span>
  );
}

/** Reminder (giao diện, chưa nối backend). */
export function ReminderSection() {
  const t = useT();
  const comingSoon = (
    <Badge tone="neutral" variant="outline" size="sm">
      {t("settings.comingSoon")}
    </Badge>
  );
  return (
    <SettingsSection icon={<FaBell size={16} />} iconCls="text-rose-500 bg-rose-50" title={t("settings.reminders")} badge={comingSoon}>
      <div className="flex flex-col opacity-60 pointer-events-none" aria-disabled>
        {REMINDERS.map((r) => (
          <div key={r.label} className="flex items-center gap-4 py-3.5 border-b border-line last:border-b-0">
            <span className="w-9 h-9 rounded-xl bg-soft text-muted flex items-center justify-center shrink-0">{r.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-ink font-semibold text-[0.92rem]">{t(r.label)}</div>
              <div className="text-muted text-[0.8rem]">{t(r.hint)}</div>
            </div>
            <Switch on={r.on} />
          </div>
        ))}
      </div>
    </SettingsSection>
  );
}
