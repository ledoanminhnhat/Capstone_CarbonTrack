"use client";

import { FaAngleRight, FaBell, FaBullseye, FaCircleHalfStroke, FaEyeSlash, FaLock, FaUser } from "react-icons/fa6";
import Badge from "@/components/ui/Badge";
import type { SettingsTab } from "../hooks/useSettingsTab";
import { useT } from "@/i18n/I18nProvider";

export const SETTINGS_ITEMS: {
  id: SettingsTab;
  icon: React.ReactNode;
  iconCls: string;
  soon?: boolean;
}[] = [
  { id: "profile", icon: <FaUser size={16} />, iconCls: "text-brand-600 bg-brand-50" },
  { id: "password", icon: <FaLock size={16} />, iconCls: "text-sky-600 bg-sky-50" },
  { id: "tracking", icon: <FaBullseye size={16} />, iconCls: "text-amber-500 bg-amber-50" },
  { id: "appearance", icon: <FaCircleHalfStroke size={16} />, iconCls: "text-violet-600 bg-violet-50" },
  { id: "hidden", icon: <FaEyeSlash size={16} />, iconCls: "text-slate-600 bg-slate-100" },
  { id: "reminders", icon: <FaBell size={16} />, iconCls: "text-rose-500 bg-rose-50", soon: true },
];

/**
 * Danh sách mục Settings (style thẻ kiểu mobile).
 * - Desktop: cột bên trái, mục đang mở được tô sáng.
 * - Mobile: màn hình danh sách, bấm vào để mở mục (active = null).
 */
export default function SettingsNav({
  active,
  onSelect,
  className = "",
}: {
  active: SettingsTab | null;
  onSelect: (t: SettingsTab) => void;
  className?: string;
}) {
  const t = useT();
  return (
    <nav
      aria-label={t("settings.sections")}
      className={`bg-surface rounded-2xl shadow-card border border-line p-2 sm:p-3 flex flex-col gap-1.5 self-start ${className}`}
    >
      {SETTINGS_ITEMS.map((it) => {
        const on = it.id === active;
        return (
          <button
            key={it.id}
            onClick={() => onSelect(it.id)}
            aria-current={on ? "page" : undefined}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl text-left transition-all duration-150 group ${
              on ? "bg-brand-50" : "hover:bg-subtle"
            }`}
          >
            <span className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${it.iconCls}`}>
              {it.icon}
            </span>
            <span className="flex-1 min-w-0">
              <span
                className={`flex items-center gap-2 font-bold text-[0.95rem] transition-colors ${
                  on ? "text-brand-700" : "text-ink group-hover:text-brand-600"
                }`}
              >
                {t(`settings.items.${it.id}.label`)}
                {it.soon && (
                  <Badge tone="neutral" variant="outline" size="sm">
                    {t("settings.soon")}
                  </Badge>
                )}
              </span>
              <span className="block text-muted text-[0.8rem] mt-0.5 truncate">{t(`settings.items.${it.id}.hint`)}</span>
            </span>
            <FaAngleRight
              size={14}
              className={`shrink-0 transition-all ${
                on ? "text-brand-600" : "text-muted/60 group-hover:text-brand-600 group-hover:translate-x-1"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
