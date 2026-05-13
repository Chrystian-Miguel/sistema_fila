package com.GerenciadorDeFila.gerenciador_filas_online.controller;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.SetorDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.services.SetorServices;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/setores")
public class SetorController {

    private final SetorServices setorServices;

    public SetorController(SetorServices setorServices) {
        this.setorServices = setorServices;
    }

    @GetMapping
    @Operation(summary = "Lista todos os setores cadastrados")
    public ResponseEntity<List<SetorDTO>> getAllSetores() {

        return ResponseEntity.ok(setorServices.findAll());
    }
}
