package com.chronotask.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users") // Creamos la tabla "users" en PostgreSQL
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // ID automático (1, 2, 3...)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false, unique = true) // Impide correos duplicados
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private Integer xp = 0; // Puntos de experiencia de ChronoTask

    // Constructor vacío obligatorio para JPA / Hibernate
    public User() {}

    // Constructor para crear nuevos usuarios
    public User(String nombre, String email, String password) {
        this.nombre = nombre;
        this.email = email;
        this.password = password;
        this.xp = 0;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Integer getXp() { return xp; }
    public void setXp(Integer xp) { this.xp = xp; }
}
