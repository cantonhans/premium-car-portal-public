package com.example.demo.repository;

import com.example.demo.entity.Car;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CarRepository extends JpaRepository<Car, Long> {
    /**
     * * Generates SQL: WHERE LOWER(brand) LIKE %keyword% OR LOWER(model) LIKE
     * %keyword%
     * Enables fuzzy search for both brand and model, ignoring case sensitivity.
     */
    List<Car> findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(String brand, String model);

    /**
     * * Retrieve a list of all unique brands in the database.
     * Used for populating category filters in the UI.
     */
    @Query("SELECT DISTINCT c.brand FROM Car c")
    List<String> findDistinctBrands();

    /**
     * * Precise filtering by brand name.
     * Used for categorical sorting on the inventory page.
     */
    List<Car> findByBrandIgnoreCase(String brand);
}