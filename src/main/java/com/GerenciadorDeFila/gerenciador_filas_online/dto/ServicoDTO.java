package com.GerenciadorDeFila.gerenciador_filas_online.dto;

public record ServicoDTO(
        Long id,
        String descricao,
        Integer tempoMedioAtendimento,
        String tag,
        Long setorId
) {}