package com.GerenciadorDeFila.gerenciador_filas_online.mapper;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.AtendenteDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Atendente;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AtendenteMapper {

    AtendenteDTO toDTO(Atendente atendente);

    Atendente toEntity(AtendenteDTO dto);
}
