"use client";

import { FaLeaf, FaTrophy } from "react-icons/fa6";
import SectionTitle from "@/components/ui/SectionTitle";
import type { Author, LeaderboardEntry } from "../types";
import PresenceAvatar from "@/components/ui/PresenceAvatar";
import { useT } from "@/i18n/I18nProvider";

const RANK_COLOR = ["text-amber-500", "text-muted", "text-orange-400"];

export function LeaderboardCard({ leaders, meId }: { leaders: LeaderboardEntry[]; meId?: string }) {
  const t = useT();
  return (
    <div className="bg-surface rounded-2xl shadow-card p-6">
      <h3 className="m-0 mb-4 text-ink text-[1.1rem] font-bold flex items-center gap-2">
        <FaTrophy className="text-amber-500" size={22} /> {t("community.leaderboard")}
      </h3>
      {leaders.length === 0 ? (
        <p className="text-muted text-sm m-0">{t("community.noPoints")}</p>
      ) : (
        <ol className="m-0 p-0 list-none flex flex-col gap-3">
          {leaders.map((l, i) => (
            <li key={l.id} className="flex items-center gap-3">
              <span className={`w-6 text-center font-extrabold ${RANK_COLOR[i] ?? "text-muted"}`}>{i + 1}</span>
              <PresenceAvatar {...l} size="sm" />
              <span className="flex-1 text-ink font-semibold text-[0.9rem] truncate">
                {l.name}
                {l.id === meId && <span className="text-muted font-normal"> {t("community.you")}</span>}
              </span>
              <span className="text-brand-600 font-bold text-[0.85rem]">{l.points.toLocaleString()}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function GuidelinesCard() {
  const t = useT();
  return (
    <div className="bg-gradient-ocean text-white rounded-2xl p-6 shadow-glow-ocean">
      <h3 className="m-0 mb-2 text-[1.05rem] font-bold flex items-center gap-2">
        <FaLeaf size={16} /> {t("community.guidelinesTitle")}
      </h3>
      <p className="m-0 text-white/90 text-[0.9rem] leading-relaxed">
        {t("community.guidelinesBefore")}
        <b>{t("community.hideUser")}</b>
        {t("community.guidelinesAfter")}
      </p>
    </div>
  );
}

export function HiddenUsersCard({ muted, onUnhide }: { muted: Author[]; onUnhide: (a: Author) => void }) {
  const t = useT();
  if (muted.length === 0) return null;
  return (
    <div className="bg-surface rounded-2xl shadow-card p-6">
      <SectionTitle count={muted.length}>{t("community.hiddenUsers")}</SectionTitle>
      <ul className="m-0 p-0 list-none flex flex-col gap-3">
        {muted.map((m) => (
          <li key={m.id} className="flex items-center gap-3">
            <PresenceAvatar {...m} size="sm" />
            <span className="flex-1 text-ink text-[0.9rem] truncate">{m.name}</span>
            <button onClick={() => onUnhide(m)} className="text-brand-600 text-[0.8rem] font-semibold hover:underline">
              {t("community.unhide")}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
