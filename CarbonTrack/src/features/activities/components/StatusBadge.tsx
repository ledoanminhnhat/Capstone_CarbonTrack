"use client";

import { FaArrowTrendUp, FaSeedling } from "react-icons/fa6";
import Badge from "@/components/ui/Badge";
import { HIGH_EMISSION_KG } from "@/constants/app";
import type { Activity } from "../types";
import { useI18n } from "@/i18n/I18nProvider";

/** Mức phát thải của 1 activity: High (≥ 5 kg) đỏ / Low xanh. Dùng ở History + Recent Activities. */
export default function StatusBadge({ status }: { status: Activity["status"] }) {
  const { tDyn, t } = useI18n();
  const high = status === "High";
  return (
    <span title={high ? t("status.highHint", { kg: HIGH_EMISSION_KG }) : t("status.lowHint", { kg: HIGH_EMISSION_KG })}>
      <Badge
        tone={high ? "danger" : "success"}
        variant="outline"
        size="sm"
        icon={high ? <FaArrowTrendUp size={11} /> : <FaSeedling size={11} />}
      >
        {tDyn(`status.${status}`, status)}
      </Badge>
    </span>
  );
}
