package com.example.demo.controller;

import com.example.demo.entity.Car;
import com.example.demo.repository.CarRepository;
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

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:5173") // 允许前端 React 跨域访问
public class CarController {

    @Autowired
    private CarRepository carRepository;

    // --- 1. 车辆管理基础接口 ---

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
        if (brand.equalsIgnoreCase("All")) {
            return carRepository.findAll();
        }
        return carRepository.findByBrandIgnoreCase(brand);
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        List<Car> cars = carRepository.findAll();
        long totalCount = cars.size();
        double totalValue = cars.stream()
                .mapToDouble(car -> car.getPrice())
                .sum();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCount", totalCount);
        stats.put("totalValue", totalValue);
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

    // --- 2. 预约试驾功能：写入本地文件 ---

    @PostMapping("/test-drive")
    public ResponseEntity<String> bookTestDrive(@RequestBody TestDriveRequest request) {
        // 确保你的项目根目录下有 data 文件夹，否则会报错
        String filePath = "./data/test_drives.txt";

        try (FileWriter fw = new FileWriter(filePath, true); // true 表示追加模式，不会覆盖旧内容
                PrintWriter pw = new PrintWriter(fw)) {

            // 获取当前系统时间并格式化
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

            // 构造一行记录
            String record = String.format(
                    "[%s] Car: %s (ID: %s) | Customer: %s | Phone: %s | Appt Date: %s",
                    timestamp,
                    request.carName,
                    request.carId,
                    request.customerName,
                    request.phone,
                    request.date);

            pw.println(record); // 写入文件并换行
            return ResponseEntity.ok("Success! Your test drive request has been recorded.");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error saving request: " + e.getMessage());
        }
    }

    // --- 3. 数据传输对象 (DTO) ---
    // 用于接收预约表单的 JSON 数据
    public static class TestDriveRequest {
        public String carId;
        public String carName;
        public String customerName;
        public String phone;
        public String date;
    }
}