package com.chronotask.backend.service;

import com.chronotask.backend.dto.AuthResponse;
import com.chronotask.backend.dto.LoginRequest;
import com.chronotask.backend.dto.RegisterRequest;
import com.chronotask.backend.model.User;
import com.chronotask.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Spring inyecta automáticamente el repositorio y el encriptador BCrypt
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Lógica para registrar una cuenta nueva
    public AuthResponse registrar(RegisterRequest request) {
        // 1. Verificar que el correo no esté ya registrado
        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            throw new RuntimeException("Este correo ya está registrado en ChronoTask.");
        }

        // 2. Crear usuario y encriptar su contraseña antes de guardar
        User nuevoUsuario = new User(
                request.getNombre().trim(),
                request.getEmail().trim().toLowerCase(),
                passwordEncoder.encode(request.getPassword())
        );

        User guardado = userRepository.save(nuevoUsuario);

        // 3. Devolver respuesta segura (sin contraseña)
        return new AuthResponse(
                "Cuenta creada exitosamente. ¡Bienvenido a ChronoTask!",
                guardado.getId(),
                guardado.getNombre(),
                guardado.getEmail(),
                guardado.getXp()
        );
    }

    // Lógica para iniciar sesión
    public AuthResponse login(LoginRequest request) {
        // 1. Buscar usuario por correo
        User usuario = userRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new RuntimeException("Correo o contraseña incorrectos."));

        // 2. Comparar la contraseña escrita con la huella encriptada en PostgreSQL
        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            throw new RuntimeException("Correo o contraseña incorrectos.");
        }

        // 3. Devolver datos del usuario autenticado
        return new AuthResponse(
                "Inicio de sesión exitoso.",
                usuario.getId(),
                usuario.getNombre(),
                usuario.getEmail(),
                usuario.getXp()
        );
    }
}