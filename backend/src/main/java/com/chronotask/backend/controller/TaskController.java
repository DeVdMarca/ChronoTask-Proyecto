package com.chronotask.backend.controller;

import com.chronotask.backend.model.Task;
import com.chronotask.backend.model.User;
import com.chronotask.backend.repository.TaskRepository;
import com.chronotask.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskController(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    // 1. OBTENER TODAS LAS TAREAS DE UN USUARIO: GET /api/tasks/user/{userId}
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Task>> obtenerTareasPorUsuario(@PathVariable Long userId) {
        return ResponseEntity.ok(taskRepository.findByUserId(userId));
    }

    // 2. CREAR UNA TAREA NUEVA: POST /api/tasks/user/{userId}
    @PostMapping("/user/{userId}")
    public ResponseEntity<?> crearTarea(@PathVariable Long userId, @RequestBody Task nuevaTarea) {
        User usuario = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        nuevaTarea.setUser(usuario);
        if (nuevaTarea.getStatus() == null) nuevaTarea.setStatus("PORHACER");
        if (nuevaTarea.getChecklistJson() == null) nuevaTarea.setChecklistJson("[]");

        Task guardada = taskRepository.save(nuevaTarea);
        return ResponseEntity.ok(guardada);
    }

    // 3. ACTUALIZAR UNA TAREA (Estado DONE, descripción o checklist): PUT /api/tasks/{taskId}
    @PutMapping("/{taskId}")
    public ResponseEntity<?> actualizarTarea(@PathVariable Long taskId, @RequestBody Task datosActualizados) {
        Task tarea = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Tarea no encontrada"));

        if (datosActualizados.getTitulo() != null) tarea.setTitulo(datosActualizados.getTitulo());
        if (datosActualizados.getDescripcion() != null) tarea.setDescripcion(datosActualizados.getDescripcion());
        if (datosActualizados.getImpacto() != null) tarea.setImpacto(datosActualizados.getImpacto());
        if (datosActualizados.getCarpeta() != null) tarea.setCarpeta(datosActualizados.getCarpeta());
        if (datosActualizados.getStatus() != null) tarea.setStatus(datosActualizados.getStatus());
        if (datosActualizados.getFecha() != null) tarea.setFecha(datosActualizados.getFecha());
        if (datosActualizados.getChecklistJson() != null) tarea.setChecklistJson(datosActualizados.getChecklistJson());

        return ResponseEntity.ok(taskRepository.save(tarea));
    }

    // 4. ELIMINAR UNA TAREA: DELETE /api/tasks/{taskId}
    @DeleteMapping("/{taskId}")
    public ResponseEntity<?> eliminarTarea(@PathVariable Long taskId) {
        if (!taskRepository.existsById(taskId)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Tarea no encontrada"));
        }
        taskRepository.deleteById(taskId);
        return ResponseEntity.ok(Map.of("mensaje", "Tarea eliminada correctamente"));
    }

    // 5. ACTUALIZAR PUNTOS XP DEL USUARIO: PATCH /api/tasks/user/{userId}/xp
    @PatchMapping("/user/{userId}/xp")
    public ResponseEntity<?> actualizarXp(@PathVariable Long userId, @RequestBody Map<String, Integer> body) {
        User usuario = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        usuario.setXp(body.getOrDefault("xp", usuario.getXp()));
        userRepository.save(usuario);
        return ResponseEntity.ok(Map.of("xp", usuario.getXp()));
    }
}

