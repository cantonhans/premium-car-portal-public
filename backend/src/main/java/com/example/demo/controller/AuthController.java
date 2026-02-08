package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        // 1. Locate user by username
        return userRepository.findByUsername(loginUser.getUsername())
                // 2. Simple plaintext password comparison
                // NOTE: Use BCrypt for production-level security
                .filter(user -> user.getPassword().equals(loginUser.getPassword()))
                // 3. Authentication success: return full user object (including ID and Role)
                .map(user -> ResponseEntity.ok(user))
                // 4. Authentication failed: return 401 Unauthorized
                .orElse(ResponseEntity.status(401).build());
    }

    // Optional: Simple registration endpoint for testing purposes
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userRepository.save(user);
    }
}