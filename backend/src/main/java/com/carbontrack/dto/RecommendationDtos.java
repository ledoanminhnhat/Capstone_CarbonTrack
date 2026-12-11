package com.carbontrack.dto;

import java.util.List;

public class RecommendationDtos {

    public record CategoryBreakdown(
            String category,
            double co2,
            double percent,
            String topSub,
            double topSubPercent
    ) {}

    public record Recommendation(
            String id,
            String title,
            String description,
            String category,
            String source,
            double estimatedSavingKg,
            String difficulty,
            String challengeMatch,
            int challengeTarget
    ) {}

    public record RecommendationResponse(
            String period,
            double totalCo2,
            double totalPotentialSaving,
            List<CategoryBreakdown> breakdown,
            List<Recommendation> recommendations
    ) {}

    public record ApplyResponse(String challengeId, String title) {}
}
