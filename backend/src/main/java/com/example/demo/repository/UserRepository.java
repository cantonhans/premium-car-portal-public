package com.example.demo.repository;

import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    /**
     * Locate user by username during the authentication process.
     * Used to verify credentials and retrieve user context (ID, Role).
     */
    Optional<User> findByUsername(String username);
}