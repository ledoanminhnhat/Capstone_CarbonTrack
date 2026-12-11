"use client";

import { useAsync } from "@/hooks/useAsync";
import type { Author } from "../types";
import { getCommentLikers, getPostLikers, getPostSharers } from "../services/community.service";

export interface LikersTarget {
  kind: "post" | "comment" | "shares";
  id: string;
}

export function useLikers(target: LikersTarget | null) {
  const { data, loading, error } = useAsync<Author[]>(
    async () => {
      if (!target) return [];
      if (target.kind === "shares") return getPostSharers(target.id);
      return target.kind === "post" ? getPostLikers(target.id) : getCommentLikers(target.id);
    },
    [target?.kind, target?.id],
    []
  );
  return { likers: data ?? [], loading, error };
}
