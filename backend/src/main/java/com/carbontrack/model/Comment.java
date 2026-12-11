package com.carbontrack.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@Document(collection = "comments")
public class Comment implements HasId {

    @Id
    private String id;

    @Indexed
    private String postId;

    @Indexed
    private String parentId;

    private String userId;
    private String content;
    private Instant createdAt;

    private List<String> likedBy = new ArrayList<>();
}
