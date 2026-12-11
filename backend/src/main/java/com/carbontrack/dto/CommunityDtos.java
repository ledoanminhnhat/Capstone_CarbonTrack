package com.carbontrack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

public class CommunityDtos {

    public static final int MAX_CONTENT = 5000;
    public static final int MAX_IMAGES = 3;
    public static final int MAX_COMMENT = 1000;

    public record CreatePostRequest(
            @Size(max = MAX_CONTENT) String content,
            @Size(max = MAX_IMAGES) List<String> imageUrls
    ) {}

    public record CreateCommentRequest(
            @NotBlank @Size(max = MAX_COMMENT) String content,
            String parentId
    ) {}

    public record Author(String id, String name, String avatarUrl, Instant lastActiveAt) {}

    public record PostView(
            String id,
            Author author,
            String content,
            List<String> imageUrls,
            int likeCount,
            boolean likedByMe,
            List<Author> recentLikers,
            List<CommentView> previewComments,
            int commentCount,
            int shareCount,
            boolean sharedByMe,
            Instant createdAt,
            boolean canDelete
    ) {}

    public record FeedPage(List<PostView> posts, int page, boolean hasMore) {}

    public record CommentView(
            String id,
            Author author,
            String content,
            Instant createdAt,
            boolean canDelete,
            int likeCount,
            boolean likedByMe,
            String parentId,
            int replyCount
    ) {}

    public record LikeResult(int likeCount, boolean likedByMe, List<Author> recentLikers) {
        public LikeResult(int likeCount, boolean likedByMe) {
            this(likeCount, likedByMe, List.of());
        }
    }

    public record ShareResult(int shareCount, boolean sharedByMe) {}

    public record LeaderboardEntry(String id, String name, String avatarUrl, int points, Instant lastActiveAt) {}

    public record UploadSignature(
            String cloudName,
            String apiKey,
            long timestamp,
            String signature,
            String folder,
            String allowedFormats,
            String transformation,
            long maxBytes
    ) {}
}
