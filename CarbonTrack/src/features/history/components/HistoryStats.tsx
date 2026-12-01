"use client";

import { FaChartLine, FaCloud, FaFire, FaListUl } from "react-icons/fa6";
import StatTile from "@/components/ui/StatTile";
import { HIGH_EMISSION_KG } from "@/constants/app";
import { useT } from "@/i18n/I18nProvider";

export default function HistoryStats({
  total,
  count,
  average,
  highCount,
}: {
  total: number;
  count: number;
  average: number;
  highCount: number;
}) {
  const t = useT();
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6">
      <StatTile variant="brand" label={t("history.totalEmissions")} value={total.toFixed(1)} unit="kg CO₂e" icon={<FaCloud size={16} />} />
      <StatTile label={t("history.activities")} value={count} unit={t("history.logged")} icon={<FaListUl size={16} />} iconCls="text-sky-600 bg-sky-50" />
      <StatTile
        label={t("history.average")}
        value={average.toFixed(1)}
        unit={t("history.perActivity")}
        icon={<FaChartLine size={16} />}
        iconCls="text-amber-500 bg-amber-50"
      />
      <StatTile
        label={t("history.highEmission")}
        value={highCount}
        unit={t("history.highUnit", { kg: HIGH_EMISSION_KG })}
        icon={<FaFire size={16} />}
        iconCls="text-rose-500 bg-rose-50"
      />
    </section>
  );
}
