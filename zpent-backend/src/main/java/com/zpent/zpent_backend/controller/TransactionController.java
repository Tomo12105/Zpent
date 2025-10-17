package com.zpent.zpent_backend.controller;

import com.zpent.zpent_backend.model.Transaction;
import com.zpent.zpent_backend.model.Category;
import com.zpent.zpent_backend.repository.CategoryRepository;
import com.zpent.zpent_backend.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.LocalDateTime;
import java.util.List;

// DTO FOR INPUT
class TransactionDTO {
    public String description;
    public BigDecimal amount;
    public String date;
    public Long categoryId;
    public String type;
    public String notes;
    public Long userId;
}

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:5173")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @Autowired
    private CategoryRepository categoryRepository;

    @GetMapping("/user/{userId}")
    public List<Transaction> getTransactionsByUser(@PathVariable Long userId) {
        return transactionService.getAllTransactionsByUser(userId);
    }

    @PostMapping
    public Transaction createTransaction(@RequestBody TransactionDTO dto) {
        Category category = categoryRepository.findById(dto.categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Transaction transaction = new Transaction();
        transaction.setDescription(dto.description);
        transaction.setAmount(dto.amount);
        LocalDateTime dateTime = OffsetDateTime.parse(dto.date).toLocalDateTime();
        transaction.setDate(dateTime);
        transaction.setCategory(category);
        transaction.setType(dto.type);
        transaction.setNotes(dto.notes);
        transaction.setUserId(dto.userId);

        return transactionService.createTransaction(transaction);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/user/{userId}/type/{type}")
    public List<Transaction> getTransactionsByType(
            @PathVariable Long userId,
            @PathVariable String type) {
        return transactionService.getTransactionsByType(userId, type);
    }
}
