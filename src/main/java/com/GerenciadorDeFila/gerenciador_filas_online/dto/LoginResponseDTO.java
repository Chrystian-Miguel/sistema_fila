package com.GerenciadorDeFila.gerenciador_filas_online.dto;

import com.GerenciadorDeFila.gerenciador_filas_online.model.usuario.UserRole;

public record LoginResponseDTO(String id,String nome, String email, UserRole role, String token) {
}
