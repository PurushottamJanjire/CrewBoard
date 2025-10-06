package com.crewboard.crewboard_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthChek {
    @GetMapping("/health")
    public String health() {
        return "OKAY";
    }
}
