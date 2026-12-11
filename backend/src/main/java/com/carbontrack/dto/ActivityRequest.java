package com.carbontrack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public record ActivityRequest(
        @NotBlank String category,
        @NotBlank String subCategory,
        @Positive double amount
) {}
