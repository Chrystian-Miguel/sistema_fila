package com.GerenciadorDeFila.gerenciador_filas_online.mapper;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.SetorDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Setor;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface SetorMapper {

    SetorDTO toDTO(Setor setor);

    Setor toEntity(SetorDTO dto);
}