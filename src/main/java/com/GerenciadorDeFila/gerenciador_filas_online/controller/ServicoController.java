package com.GerenciadorDeFila.gerenciador_filas_online.controller;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.ServicoDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.services.ServicoService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/servicos")
public class ServicoController {

    private final ServicoService servicoService;

    public ServicoController(ServicoService servicoService) {
        this.servicoService = servicoService;
    }

    @GetMapping("/setor/{setorId}")
    @Operation(summary = "Lista todos os serviços de um setor específico")
    public ResponseEntity<List<ServicoDTO>> getServicosBySetor(@PathVariable Long setorId) {
        return ResponseEntity.ok(servicoService.findBySetor(setorId));
    }
}
