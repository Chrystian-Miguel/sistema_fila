package com.GerenciadorDeFila.gerenciador_filas_online.controller;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.PrioridadeDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.services.PrioridadeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/prioridades")
@Tag(name = "Prioridades", description = "Endpoints para gerenciamento de prioridades")
public class PrioridadeController {

    private final PrioridadeService prioridadeService;

    public PrioridadeController(PrioridadeService prioridadeService) {
        this.prioridadeService = prioridadeService;
    }

    @GetMapping
    @Operation(summary = "Lista todas as prioridades cadastradas")
    public ResponseEntity<List<PrioridadeDTO>> getAllPrioridades() {
        return ResponseEntity.ok(prioridadeService.findAll());
    }
}