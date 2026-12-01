import type { Activity } from "@/features/activities/types";
import { downloadCsv } from "@/utils/csv";
import { isoDate } from "@/utils/date";
import type { TFunc } from "@/i18n/types";

/** Xuất các dòng đang lọc ra CSV. */
export function exportHistoryCsv(rows: Activity[], t: TFunc, tDyn: (key: string, fallback: string) => string) {
  downloadCsv(
    `carbontrack-history-${isoDate()}.csv`,
    [
      t("history.csvHeaders.date"),
      t("history.csvHeaders.category"),
      t("history.csvHeaders.activity"),
      t("history.csvHeaders.detail"),
      t("history.csvHeaders.co2"),
      t("history.csvHeaders.status"),
    ],
    rows.map((a) => [
      a.date,
      tDyn(`category.${a.category}`, a.category),
      tDyn(`sub.${a.activity}`, a.activity),
      a.detail,
      a.co2,
      tDyn(`status.${a.status}`, a.status),
    ])
  );
}
