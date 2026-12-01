"use client";

import { FaBolt, FaCompass, FaStar, FaTrophy } from "react-icons/fa6";
import StatTile from "@/components/ui/StatTile";
import { useT } from "@/i18n/I18nProvider";

export default function ChallengeStats({
  inProgress,
  completed,
  available,
  pointsEarned,
}: {
  inProgress: number;
  completed: number;
  available: number;
  pointsEarned: number;
}) {
  const t = useT();
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
      <StatTile variant="brand" label={t("challenges.inProgress")} value={inProgress} unit={t("challenges.unitChallenges")} icon={<FaBolt size={16} />} />
      <StatTile
        label={t("challenges.completed")}
        value={completed}
        unit={t("challenges.unitChallenges")}
        icon={<FaTrophy size={16} />}
        iconCls="text-amber-500 bg-amber-50"
      />
      <StatTile label={t("challenges.available")} value={available} unit={t("challenges.toJoin")} icon={<FaCompass size={16} />} iconCls="text-sky-600 bg-sky-50" />
      <StatTile
        variant="ocean"
        label={t("challenges.pointsEarned")}
        value={pointsEarned.toLocaleString()}
        unit={t("challenges.fromChallenges")}
        icon={<FaStar size={16} />}
      />
    </section>
  );
}
