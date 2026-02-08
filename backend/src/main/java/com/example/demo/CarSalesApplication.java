package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController // 1. 添加这个注解，让这个类具备处理 Web 请求的能力
public class CarSalesApplication {

    public static void main(String[] args) {
        SpringApplication.run(CarSalesApplication.class, args);
    }

    // 2. 将测试接口直接放在这里
    @CrossOrigin(origins = "http://localhost:5173")
    @GetMapping("/api/hello")
    public String hello() {
        return "Backend Started";
    }
}