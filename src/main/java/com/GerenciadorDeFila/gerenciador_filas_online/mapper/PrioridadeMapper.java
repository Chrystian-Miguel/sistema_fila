package com.GerenciadorDeFila.gerenciador_filas_online.mapper;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.PrioridadeDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Prioridade;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PrioridadeMapper {

    PrioridadeDTO toDTO(Prioridade prioridade);
}