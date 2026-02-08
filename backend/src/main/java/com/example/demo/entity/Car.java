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

    // --- 多对多关系核心配置 ---
    @ManyToMany
    @JoinTable(name = "car_favorites", // 中间表的名字
            joinColumns = @JoinColumn(name = "car_id"), // 本表ID
            inverseJoinColumns = @JoinColumn(name = "user_id") // 对方ID
    )
    // 防止 JSON 序列化时，User 又去拿 Car，导致无限递归
    @JsonIgnoreProperties("favoriteCars")
    private Set<User> favoritedBy = new HashSet<>();

    // --- 手动 Getter/Setter (比 @Data 更安全) ---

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