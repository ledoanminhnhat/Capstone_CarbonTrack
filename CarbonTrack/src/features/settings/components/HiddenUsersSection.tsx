"use client";

import { FaEyeSlash } from "react-icons/fa6";
import PresenceAvatar from "@/components/ui/PresenceAvatar";
import { useMutedUsers } from "@/features/community/hooks/useMutedUsers";
import SettingsSection from "./SettingsSection";
import { useT } from "@/i18n/I18nProvider";

/** Tab "Người dùng đã ẩn": danh sách người đã ẩn trong Cộng đồng + nút bỏ ẩn. */
export default function HiddenUsersSection() {
  const t = useT();
  const { muted, unmute } = useMutedUsers();

  return (
    <SettingsSection icon={<FaEyeSlash size={16} />} iconCls="text-slate-600 bg-slate-100" title={t("settings.items.hidden.label")}>
      <p className="m-0 -mt-2 text-muted text-sm">{t("settings.hiddenUsersHint")}</p>
      {muted.length === 0 ? (
        <p className="m-0 py-6 text-center text-muted text-sm">{t("settings.noHiddenUsers")}</p>
      ) : (
        <ul className="m-0 p-0 list-none flex flex-col">
          {muted.map((m) => (
            <li key={m.id} className="flex items-center gap-3 py-3 border-b border-line last:border-b-0">
              <PresenceAvatar {...m} size="sm" />
              <span className="flex-1 min-w-0 text-ink font-semibold text-[0.92rem] truncate">{m.name}</span>
              <button
                onClick={() => unmute(m)}
                className="shrink-0 text-brand-600 text-sm font-semibold px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
              >
                {t("community.unhide")}
              </button>
            </li>
          ))}
        </ul>
      )}
    </SettingsSection>
  );
}
