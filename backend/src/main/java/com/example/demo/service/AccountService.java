package com.example.demo.service;

import com.example.demo.model.Account;
import com.example.demo.repository.AccountRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountService {
    private final AccountRepository repo;

    public AccountService(AccountRepository repo) {
        this.repo = repo;
    }

    public List<Account> getByUserId(Long userId) {
        return repo.findByUserId(userId);
    }

    public Account save(Account account) {
        return repo.save(account);
    }
}
