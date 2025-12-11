package com.fullstack.backend.repository;

import com.fullstack.backend.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface TaskRepository extends JpaRepository<Task, Integer> {
    List<Task> findByTaskListId(Integer taskListId);
}
