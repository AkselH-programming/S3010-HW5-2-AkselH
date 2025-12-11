package com.fullstack.backend.service;

import com.fullstack.backend.model.User;
import com.fullstack.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    // TODO: Initialize our UserRepository as a private final variable and name it repo
    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }

    public User createUser(User user) {
        return repo.save(user);
    }

    public void deleteUser(Integer id) {
        repo.deleteById(id);
    }

    public User loginUser(String email, String pass) {
        return repo.findAll().stream()
            .filter(u -> u.getEmail().equals(email) && u.getPass().equals(pass))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("Invalid email or password"));
    }
}
