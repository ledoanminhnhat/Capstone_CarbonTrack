package com.carbontrack.repository;

import com.carbontrack.model.Activity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ActivityRepository extends MongoRepository<Activity, String> {

    List<Activity> findByUserId(String userId);

    long countByUserId(String userId);

    void deleteByUserId(String userId);
}
