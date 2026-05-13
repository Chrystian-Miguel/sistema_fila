package com.GerenciadorDeFila.gerenciador_filas_online.dto;

public record CaixaDTO(
        Long id,
        String descricao,
        SetorDTO setor,
        AtendenteDTO atendente
) {}
