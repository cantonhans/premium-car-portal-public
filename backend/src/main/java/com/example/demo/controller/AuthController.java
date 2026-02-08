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
        // 1. 查找用户
        return userRepository.findByUsername(loginUser.getUsername())
                // 2. 简单的明文密码比对 (生产环境请用 BCrypt)
                .filter(user -> user.getPassword().equals(loginUser.getPassword()))
                .map(user -> ResponseEntity.ok(user)) // 3. 密码正确，返回完整用户信息(含ID)
                .orElse(ResponseEntity.status(401).build()); // 4. 失败返回 401
    }

    // 可选：简单的注册接口（方便你测试）
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userRepository.save(user);
    }
}