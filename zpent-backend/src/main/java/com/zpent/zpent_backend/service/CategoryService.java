package com.zpent.zpent_backend.service;

import com.zpent.zpent_backend.model.Category;
import com.zpent.zpent_backend.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @PostConstruct
    public void initializeCategories() {
        if (categoryRepository.count() == 0) {
            // Create default categories
            createDefaultCategory("Food & Dining", "🍔", "expense", "#FF6B6B");
            createDefaultCategory("Transportation", "🚗", "expense", "#4ECDC4");
            createDefaultCategory("Shopping", "🛍️", "expense", "#95E1D3");
            createDefaultCategory("Entertainment", "🎬", "expense", "#F38181");
            createDefaultCategory("Bills & Utilities", "⚡", "expense", "#AA96DA");
            createDefaultCategory("Healthcare", "🏥", "expense", "#FCBAD3");
            createDefaultCategory("Education", "📚", "expense", "#FFFFD2");
            createDefaultCategory("Salary", "💰", "income", "#27AE60");
            createDefaultCategory("Freelance", "💼", "income", "#2ECC71");
            createDefaultCategory("Investments", "📈", "income", "#16A085");
            createDefaultCategory("Other", "📦", "expense", "#95A5A6");
        }
    }

    private void createDefaultCategory(String name, String icon, String type, String color) {
        Category category = new Category();
        category.setName(name);
        category.setIcon(icon);
        category.setType(type);
        category.setColor(color);
        categoryRepository.save(category);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public List<Category> getCategoriesByType(String type) {
        return categoryRepository.findByType(type);
    }
}

