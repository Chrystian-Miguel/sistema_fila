package com.GerenciadorDeFila.gerenciador_filas_online.controller;
import com.GerenciadorDeFila.gerenciador_filas_online.dto.CaixaDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.services.CaixaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;




@RestController
@RequestMapping("/api/caixas")
@Tag(name = "Caixas", description = "Endpoints para gerenciamento de caixas/guichês")
public class CaixaController {


    private final CaixaService caixaService;

    public CaixaController(CaixaService caixaService) {
        this.caixaService = caixaService;
    }


    @GetMapping("/setor/{setorId}")
    @Operation(summary = "Lista todos os caixas de um setor específico")
    public ResponseEntity<List<CaixaDTO>> getCaixasBySetor(@PathVariable Long setorId) {
        return ResponseEntity.ok(caixaService.findBySetor(setorId));
    }

}
