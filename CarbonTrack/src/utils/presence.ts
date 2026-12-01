import type { TFunc } from "@/i18n/types";

// "Đang online" = có gọi API trong vòng ONLINE_WINDOW_MS (backend ghi lastActiveAt tối đa 1 lần/phút).
export const ONLINE_WINDOW_MS = 5 * 60 * 1000;

export function isOnline(lastActiveAt: string | null | undefined, now = Date.now()): boolean {
  return !!lastActiveAt && now - new Date(lastActiveAt).getTime() < ONLINE_WINDOW_MS;
}

/**
 * "Online now" / "Active 12m ago" / "Active 3h ago" / "Active 2d ago" / "Never active".
 * short = true -> bỏ chữ "Active" ("12m ago"), dùng trong bảng Admin.
 */
export function lastActiveLabel(
  lastActiveAt: string | null | undefined,
  t: TFunc,
  { short = false, now = Date.now() }: { short?: boolean; now?: number } = {}
): string {
  if (!lastActiveAt) return t("presence.never");
  if (isOnline(lastActiveAt, now)) return t("presence.online");
  const min = Math.floor((now - new Date(lastActiveAt).getTime()) / 60000);
  if (min < 60) return t(short ? "time.minutesAgo" : "presence.minutes", { n: min });
  if (min < 1440) return t(short ? "time.hoursAgo" : "presence.hours", { n: Math.floor(min / 60) });
  return t(short ? "time.daysAgo" : "presence.days", { n: Math.floor(min / 1440) });
}
