package com.carbontrack.config;

import com.carbontrack.model.HasId;
import org.springframework.data.mongodb.core.mapping.event.BeforeConvertCallback;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class IdGeneratorCallback implements BeforeConvertCallback<HasId> {

    @Override
    public HasId onBeforeConvert(HasId entity, String collection) {
        if (entity.getId() == null || entity.getId().isBlank()) {
            entity.setId(UUID.randomUUID().toString());
        }
        return entity;
    }
}
