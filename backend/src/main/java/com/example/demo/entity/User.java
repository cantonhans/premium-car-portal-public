package com.example.demo.entity;

import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore; // 防止 JSON 循环引用

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password; // 实际开发建议加密，这里先用明文演示
    @ManyToMany(mappedBy = "favoritedBy")
    @JsonIgnore // 重要：防止在转 JSON 时产生无限循环死机
    private Set<Car> favoriteCars = new HashSet<>();

    // Getter 和 Setter
    public Set<Car> getFavoriteCars() {
        return favoriteCars;
    }

    public void setFavoriteCars(Set<Car> favoriteCars) {
        this.favoriteCars = favoriteCars;
    }

    // Getter 和 Setter
}
