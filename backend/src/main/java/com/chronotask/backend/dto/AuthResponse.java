package com.chronotask.backend.dto;



public class AuthResponse {

    private String mensaje;
    private Long userId;
    private String nombre;
    private String email;
    private Integer xp;

    public AuthResponse(String mensaje, Long userId, String nombre, String email, Integer xp) {
        this.mensaje = mensaje;
        this.userId = userId;
        this.nombre = nombre;
        this.email = email;
        this.xp = xp;
    }

    public String getMensaje() { return mensaje; }
    public Long getUserId() { return userId; }
    public String getNombre() { return nombre; }
    public String getEmail() { return email; }
    public Integer getXp() { return xp; }
}