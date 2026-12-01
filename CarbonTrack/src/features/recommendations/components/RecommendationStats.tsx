"use client";

import { FaArrowTrendDown, FaCloud, FaLeaf, FaLightbulb } from "react-icons/fa6";
import StatTile from "@/components/ui/StatTile";
import type { CategoryBreakdown, RecommendationResponse } from "../types";
import { useI18n } from "@/i18n/I18nProvider";

export default function RecommendationStats({
  rec,
  top,
  savingPct,
  periodLabel,
}: {
  rec: RecommendationResponse;
  top?: CategoryBreakdown;
  savingPct: number;
  periodLabel: string;
}) {
  const { t, tDyn } = useI18n();
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6">
      <StatTile
        variant="brand"
        label={t("recommendations.footprint", { period: periodLabel })}
        value={rec.totalCo2.toFixed(1)}
        unit="kg CO₂e"
        icon={<FaCloud size={16} />}
      />
      <StatTile
        label={t("recommendations.canBeSaved")}
        value={rec.totalPotentialSaving.toFixed(1)}
        unit={`kg CO₂e · ${savingPct}%`}
        icon={<FaArrowTrendDown size={16} />}
      />
      <StatTile
        label={t("recommendations.biggestSource")}
        value={top ? tDyn(`category.${top.category}`, top.category) : "—"}
        unit={top ? t("recommendations.mostly", { percent: top.percent, sub: tDyn(`sub.${top.topSub}`, top.topSub) }) : undefined}
        icon={<FaLeaf size={16} />}
        iconCls="text-rose-500 bg-rose-50"
      />
      <StatTile
        variant="ocean"
        label={t("recommendations.actionsForYou")}
        value={rec.recommendations.length}
        unit={t("recommendations.unitRecs")}
        icon={<FaLightbulb size={16} />}
      />
    </section>
  );
}
