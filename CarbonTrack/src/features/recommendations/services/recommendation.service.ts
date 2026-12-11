import type { RecommendationResponse } from "../types";
import { query, request } from "@/services/http";

export const getRecommendations = (month?: string) =>
  request<RecommendationResponse>(`/api/recommendations${query({ month })}`);

export const applyRecommendation = (id: string) =>
  request<{ challengeId: string; title: string }>(`/api/recommendations/${id}/apply`, { method: "POST" });
