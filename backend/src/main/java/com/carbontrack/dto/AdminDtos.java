package com.carbontrack.dto;

import java.time.Instant;
import jakarta.validation.constraints.NotBlank;

public class AdminDtos {

    public record AdminUserView(
            String id,
            String name,
            String email,
            String role,
            long activityCount,
            String avatarUrl,
            int points,
            Instant createdAt,
            Instant lastActiveAt
    ) {}

    public record UpdateRoleRequest(
            @NotBlank String role
    ) {}
}
