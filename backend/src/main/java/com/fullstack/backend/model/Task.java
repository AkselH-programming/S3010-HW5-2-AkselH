package com.fullstack.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "task")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "task_text", length = 255, nullable = false)
    private String taskText;

    @Column(nullable = false)
    private boolean completed = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "task_list_id")
    private Integer taskListId;

    public Task() {}

    // TODO: Complete this constructor for our Task model
    public Task(String taskText, boolean completed, Integer taskListId) {
        this.taskText = taskText;
        this.completed = completed;
        this.taskListId = taskListId;
        // createdAt and id are handled by the database/default values
    }

    // TODO: Complete the getters and setters for our Task model
    // NOTE when referencing the DB, the syntax is changed from underscore to lower camel case
    // So for instance, task_list_id is now taskListId
    
    // Getter for ID
    public Integer getId() { 
        return id;
    }

    // Getter and Setter for taskText
    public String getTaskText() { 
        return taskText;
    }
    public void setTaskText(String taskText) {
        this.taskText = taskText;
    }

    // Getter and Setter for completed (uses 'is' convention for boolean)
    public boolean isCompleted() { 
        return completed;
    }
    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    // Getter for createdAt (no setter, as it's set on creation)
    public LocalDateTime getCreatedAt() { 
        return createdAt;
    }

    // Getter and Setter for taskListId
    public Integer getTaskListId() { 
        return taskListId;
    }
    public void setTaskListId(Integer taskListId) {
        this.taskListId = taskListId;
    }
}
