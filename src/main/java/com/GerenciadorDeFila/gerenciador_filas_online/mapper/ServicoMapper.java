package com.GerenciadorDeFila.gerenciador_filas_online.mapper;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.ServicoDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Servico;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ServicoMapper {


    @Mapping(source = "setor.id", target = "setorId")
    ServicoDTO toDTO(Servico servico);

    @Mapping(target = "setor", ignore = true)
    Servico toEntity(ServicoDTO servicoDTO);
}