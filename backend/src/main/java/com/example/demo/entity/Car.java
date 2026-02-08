package com.example.demo.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "cars")
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String model;
    private Double price;
    private String imageUrl;

    // --- Core Configuration for Many-to-Many Relationship ---
    @ManyToMany
    @JoinTable(name = "car_favorites", joinColumns = @JoinColumn(name = "car_id"), inverseJoinColumns = @JoinColumn(name = "user_id"))
    /**
     * Prevents infinite recursion during JSON serialization.
     * This stops the User object from re-fetching the Car collection,
     * which would otherwise cause a StackOverflowError.
     */
    @JsonIgnoreProperties("favoriteCars")
    private Set<User> favoritedBy = new HashSet<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Set<User> getFavoritedBy() {
        return favoritedBy;
    }

    public void setFavoritedBy(Set<User> favoritedBy) {
        this.favoritedBy = favoritedBy;
    }
}