package com.GerenciadorDeFila.gerenciador_filas_online.repository;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Caixa;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CaixaRepository extends JpaRepository<Caixa, Long> {

    List<Caixa> findBySetorId(Long setorId);
}
