package com.example.demo.controller;

import com.example.demo.entity.Car;
import com.example.demo.entity.User;
import com.example.demo.repository.CarRepository;
import com.example.demo.repository.UserRepository; // 新增导入
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.FileWriter;
import java.io.PrintWriter;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5173")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository; // 1. 注入用户仓库

    // --- 原有车辆接口 (保持不变) ---
    @GetMapping
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    @GetMapping("/search")
    public List<Car> searchCars(@RequestParam String keyword) {
        return carRepository.findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(keyword, keyword);
    }

    @GetMapping("/brands")
    public List<String> getBrands() {
        return carRepository.findDistinctBrands();
    }

    @GetMapping("/filter")
    public List<Car> filterByBrand(@RequestParam String brand) {
        if (brand.equalsIgnoreCase("All"))
            return carRepository.findAll();
        return carRepository.findByBrandIgnoreCase(brand);
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        List<Car> cars = carRepository.findAll();
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCount", cars.size());
        stats.put("totalValue", cars.stream().mapToDouble(Car::getPrice).sum());
        return stats;
    }

    @GetMapping("/{id}")
    public Car getCarById(@PathVariable Long id) {
        return carRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Car updateCar(@PathVariable Long id, @RequestBody Car carDetails) {
        Car car = carRepository.findById(id).orElseThrow();
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setPrice(carDetails.getPrice());
        car.setImageUrl(carDetails.getImageUrl());
        return carRepository.save(car);
    }

    @PostMapping
    public Car addCar(@RequestBody Car car) {
        return carRepository.save(car);
    }

    @DeleteMapping("/{id}")
    public void deleteCar(@PathVariable Long id) {
        carRepository.deleteById(id);
    }

    // --- 新增：收藏功能接口 ---

    // 1. 切换收藏状态 (点赞/取消点赞)
    @PostMapping("/{carId}/favorite/{userId}")
    public ResponseEntity<?> toggleFavorite(@PathVariable Long carId, @PathVariable Long userId) {
        Car car = carRepository.findById(carId).orElseThrow(() -> new RuntimeException("Car not found"));
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        // 判断用户是否已经在收藏列表中
        if (car.getFavoritedBy().contains(user)) {
            car.getFavoritedBy().remove(user); // 移除
        } else {
            car.getFavoritedBy().add(user); // 添加
        }

        carRepository.save(car); // 保存关系
        return ResponseEntity.ok("Favorite status updated");
    }

    // 2. 获取特定用户的收藏列表 (用于“我的收藏”页面)
    @GetMapping("/favorites/{userId}")
    public ResponseEntity<Set<Car>> getUserFavorites(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return ResponseEntity.ok(user.getFavoriteCars());
    }

    // --- 预约试驾功能 (保持不变) ---
    @PostMapping("/test-drive")
    public ResponseEntity<String> bookTestDrive(@RequestBody TestDriveRequest request) {
        String filePath = "./data/test_drives.txt";
        try (FileWriter fw = new FileWriter(filePath, true);
                PrintWriter pw = new PrintWriter(fw)) {
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String record = String.format("[%s] Car: %s (ID: %s) | Customer: %s | Phone: %s | Appt Date: %s",
                    timestamp, request.carName, request.carId, request.customerName, request.phone, request.date);
            pw.println(record);
            return ResponseEntity.ok("Success! Your test drive request has been recorded.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error saving request: " + e.getMessage());
        }
    }

    public static class TestDriveRequest {
        public String carId;
        public String carName;
        public String customerName;
        public String phone;
        public String date;
    }
}