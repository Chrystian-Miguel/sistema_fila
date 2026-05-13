package com.GerenciadorDeFila.gerenciador_filas_online.model.usuario;

public enum UserRole {
    ADMIN("admin"),

    USER("user"),

    ATENDENTE("atendente");

    private String role;

  UserRole(String role) {
    this.role = role;
  }


  public String getRole() {
    return role;
  }
    
}
