package com.fullstack.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users") 
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(length = 50, nullable = false)
    private String username;

    @Column(length = 100, nullable = false, unique = true)
    private String email;

    @Column(name = "pass", length = 255, nullable = false)
    private String pass;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public User() {}

    // TODO: Complete this constructor for our User model
    public User(String username, String email, String pass) {
        this.username = username;
        this.email = email;
        this.pass = pass;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // TODO: Complete the getters and setters for our User model
    // NOTE when referencing the DB, the syntax is changed from underscore to lower camel case
    // So for instance, created_at is now createdAt

    // Getter for ID
    public Integer getId() { 
        return id;
    }

    // Getter and Setter for username
    public String getUsername() { 
        return username;
    }
    public void setUsername(String username) { 
        this.username = username;
    }

    // Getter and Setter for email
    public String getEmail() { 
        return email;
    }
    public void setEmail(String email) { 
        this.email = email;
    }

    // Getter and Setter for pass
    public String getPass() { 
        return pass;
    }
    public void setPass(String pass) { 
        this.pass = pass;
    }

    // Getter for createdAt (no setter needed due to @PrePersist)
    public LocalDateTime getCreatedAt() { 
        return createdAt;
    }
}