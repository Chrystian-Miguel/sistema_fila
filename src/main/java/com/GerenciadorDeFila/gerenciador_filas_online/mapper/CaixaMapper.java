package com.GerenciadorDeFila.gerenciador_filas_online.mapper;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.CaixaDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.model.Caixa;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring", uses = {SetorMapper.class, AtendenteMapper.class})
public interface CaixaMapper {

    CaixaDTO toDTO(Caixa caixa);

    Caixa toEntity(CaixaDTO dto);
}
