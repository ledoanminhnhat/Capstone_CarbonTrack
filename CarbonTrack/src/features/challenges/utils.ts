import type { TFunc } from "@/i18n/types";
import type { MatchType } from "./types";
import type { ChallengeView } from "./types";

type TDyn = (key: string, fallback: string) => string;

export const isCompleted = (c: ChallengeView) => c.status === "COMPLETED";

export const progressPercent = (c: ChallengeView) =>
  c.target > 0 ? Math.min(100, Math.round((c.progress / c.target) * 100)) : 0;

/** Tên hiển thị của matchValue (Bus -> "Xe buýt", Transport -> "Di chuyển"). */
export const matchLabel = (c: { matchType: MatchType; matchValue: string }, tDyn: TDyn) =>
  tDyn(`${c.matchType === "CATEGORY" ? "category" : "sub"}.${c.matchValue}`, c.matchValue);

/** Câu mô tả "cái gì được tính". */
export const whatCounts = (c: ChallengeView, t: TFunc, tDyn: TDyn) =>
  t(c.matchType === "CATEGORY" ? "challenges.countsCategory" : "challenges.countsSub", { value: matchLabel(c, tDyn) });
