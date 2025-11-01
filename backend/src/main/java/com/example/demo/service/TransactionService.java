package com.example.demo.service;

import com.example.demo.model.Transaction;
import com.example.demo.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {
    private final TransactionRepository repo;

    public TransactionService(TransactionRepository repo) {
        this.repo = repo;
    }

    public List<Transaction> getByUserId(Long userId) {
        return repo.findByUserId(userId);
    }

    public Transaction save(Transaction t) {
        return repo.save(t);
    }
}
