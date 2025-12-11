package com.fullstack.backend.service;

import com.fullstack.backend.model.Task;
import com.fullstack.backend.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    public List<Task> getAllTasks() {
        return repo.findAll();
    }

    public List<Task> getTasksByList(Integer listId) {
        return repo.findByTaskListId(listId);
    }

    public Task createTask(Task task) {
        return repo.save(task);
    }

    public void deleteTask(Integer id) {
        repo.deleteById(id);
    }

    public Task updateTask(Integer id, Task updated) {
        Task t = repo.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));

        t.setTaskText(updated.getTaskText());
        t.setCompleted(updated.isCompleted());

        return repo.save(t);
    }
}
