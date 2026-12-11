package com.carbontrack.service;

import com.carbontrack.dto.ActivityRequest;
import com.carbontrack.model.Activity;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Service
public class EmissionService {

    private record Factor(double co2PerUnit, String unit) {}

    private static final Map<String, Factor> FACTORS = Map.ofEntries(
            Map.entry("Motorbike",   new Factor(0.10, "km")),
            Map.entry("Car",         new Factor(0.20, "km")),
            Map.entry("Bus",         new Factor(0.08, "km")),
            Map.entry("Plane",       new Factor(0.25, "km")),
            Map.entry("Red Meat",    new Factor(27.0, "kg")),
            Map.entry("White Meat",  new Factor(6.0, "kg")),
            Map.entry("Vegetarian",  new Factor(2.0, "kg")),
            Map.entry("Electricity", new Factor(0.5, "kWh")),
            Map.entry("Gas",         new Factor(2.0, "m3")),
            Map.entry("Water",       new Factor(0.3, "m3")),
            Map.entry("Clothing",    new Factor(10.0, "item")),
            Map.entry("Electronics", new Factor(60.0, "item")),
            Map.entry("Furniture",   new Factor(40.0, "item"))
    );

    private static final double HIGH_THRESHOLD = 5.0;

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    public Activity buildActivity(String userId, ActivityRequest req) {
        Factor factor = FACTORS.get(req.subCategory());
        if (factor == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Unknown sub-category: " + req.subCategory());
        }

        double co2 = Math.round(factor.co2PerUnit() * req.amount() * 100.0) / 100.0;
        String detail = trimNumber(req.amount()) + " " + factor.unit();
        String status = co2 >= HIGH_THRESHOLD ? "High" : "Low";

        Activity activity = new Activity();
        activity.setUserId(userId);
        activity.setDate(LocalDate.now().format(DATE_FMT));
        activity.setActivity(req.subCategory());
        activity.setDetail(detail);
        activity.setCo2(co2);
        activity.setCategory(req.category());
        activity.setStatus(status);
        return activity;
    }

    private String trimNumber(double value) {
        if (value == Math.floor(value)) {
            return String.valueOf((long) value);
        }
        return String.valueOf(value);
    }
}
