package com.chronotask.backend.repository;

import com.chronotask.backend.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // Busca todas las tareas que pertenecen a un usuario específico
    List<Task> findByUserId(Long userId);
}
