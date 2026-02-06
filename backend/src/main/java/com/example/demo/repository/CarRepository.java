package com.example.demo.repository;

import com.example.demo.entity.Car;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CarRepository extends JpaRepository<Car, Long> {
    // 自动生成 SQL: WHERE LOWER(brand) LIKE %keyword% OR LOWER(model) LIKE %keyword%
    List<Car> findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(String brand, String model);

    // 💡 新增：获取所有不重复的品牌列表
    @Query("SELECT DISTINCT c.brand FROM Car c")
    List<String> findDistinctBrands();

    // 💡 新增：按品牌精确查询（用于分类筛选）
    List<Car> findByBrandIgnoreCase(String brand);
}