package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController // 1. Enables this class to handle RESTful web requests
public class CarSalesApplication {

    public static void main(String[] args) {
        SpringApplication.run(CarSalesApplication.class, args);
    }

    /**
     * 2. Health Check / Connectivity Test Endpoint
     * Allowed origins restricted to local development frontend (Vite/React)
     */
    @CrossOrigin(origins = "http://localhost:5173")
    @GetMapping("/api/hello")
    public String hello() {
        return "Backend Started";
    }
}