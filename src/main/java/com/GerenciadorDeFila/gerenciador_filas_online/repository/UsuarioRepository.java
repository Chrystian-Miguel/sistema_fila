package com.GerenciadorDeFila.gerenciador_filas_online.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Repository;

import com.GerenciadorDeFila.gerenciador_filas_online.model.usuario.Usuario;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, UUID> {

    Optional<UserDetails> findByEmail(String email);
    
    Optional<Usuario> findByEmailAndAtivoTrue(String email);

    boolean existsByEmail(String email);
}
