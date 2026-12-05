package com.chronotask.backend.repository;

import com.chronotask.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Busca un usuario por su correo (usado en el Login)
    Optional<User> findByEmail(String email);

    // Verifica si un correo ya está registrado (usado en el Registro)
    boolean existsByEmail(String email);
}