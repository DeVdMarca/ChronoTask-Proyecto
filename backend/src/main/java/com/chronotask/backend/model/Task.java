package com.chronotask.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titulo;

    @Column(columnDefinition = "TEXT") // Permite descripciones largas sin límite de 255 caracteres
    private String descripcion;

    @Column(nullable = false)
    private String impacto; // "alta", "media" o "baja"

    @Column(nullable = false)
    private String carpeta; // Ej: "Estudio", "Personal", "Bootcamp"

    @Column(nullable = false)
    private String status = "PORHACER"; // "PORHACER" o "DONE"

    @Column(nullable = false)
    private String fecha; // Guardamos el formato YYYY-MM-DDTHH:MM igual que en el frontend

    @Column(columnDefinition = "TEXT")
    private String checklistJson = "[]"; // Guardamos las subtareas en formato JSON para compatibilidad directa

    // Relación: Muchas tareas pertenecen a un único Usuario
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore // Evita bucles infinitos al convertir la tarea a JSON
    private User user;

    public Task() {}

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public String getImpacto() { return impacto; }
    public void setImpacto(String impacto) { this.impacto = impacto; }

    public String getCarpeta() { return carpeta; }
    public void setCarpeta(String carpeta) { this.carpeta = carpeta; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getFecha() { return fecha; }
    public void setFecha(String fecha) { this.fecha = fecha; }

    public String getChecklistJson() { return checklistJson; }
    public void setChecklistJson(String checklistJson) { this.checklistJson = checklistJson; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
