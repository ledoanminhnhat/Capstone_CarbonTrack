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
@Document(collection = "posts")
public class Post implements HasId {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String content;
    private List<String> imageUrls = new ArrayList<>();

    private List<String> likedBy = new ArrayList<>();
    private int commentCount;
    private List<String> sharedBy = new ArrayList<>();
    private int shareCount;

    @Indexed
    private Instant createdAt;
}
