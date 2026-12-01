"use client";

import { FaArrowTrendUp, FaListUl, FaUserGroup, FaUserShield } from "react-icons/fa6";
import StatTile from "@/components/ui/StatTile";
import { percent } from "@/utils/emission";
import { useT } from "@/i18n/I18nProvider";

export default function AdminStats({
  total,
  admins,
  active,
  activities,
}: {
  total: number;
  admins: number;
  active: number;
  activities: number;
}) {
  const t = useT();
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <StatTile variant="brand" label={t("admin.totalUsers")} value={total} unit={t("admin.accounts")} icon={<FaUserGroup size={16} />} />
      <StatTile
        label={t("admin.admins")}
        value={admins}
        unit={t("admin.regularUsers", { n: total - admins })}
        icon={<FaUserShield size={16} />}
        iconCls="text-violet-600 bg-violet-50"
      />
      <StatTile
        label={t("admin.activeUsers")}
        value={active}
        unit={t("admin.activePct", { pct: percent(active, total) })}
        icon={<FaArrowTrendUp size={16} />}
        iconCls="text-amber-500 bg-amber-50"
      />
      <StatTile
        variant="ocean"
        label={t("admin.activitiesLogged")}
        value={activities.toLocaleString()}
        unit={t("admin.acrossAll")}
        icon={<FaListUl size={16} />}
      />
    </section>
  );
}
