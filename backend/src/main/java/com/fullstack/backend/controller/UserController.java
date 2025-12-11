package com.fullstack.backend.controller;

import com.fullstack.backend.model.User;
import com.fullstack.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    // TODO: Initialize our UserService as a private final variable and name it service
    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @GetMapping
    public List<User> getAll() {
        return service.getAllUsers();
    }

    @PostMapping
    public User create(@RequestBody User user) {
        return service.createUser(user);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.deleteUser(id);
    }

    @PostMapping("/login")
    public User login(@RequestBody User loginRequest) {
        return service.loginUser(loginRequest.getEmail(), loginRequest.getPass());
    }
}