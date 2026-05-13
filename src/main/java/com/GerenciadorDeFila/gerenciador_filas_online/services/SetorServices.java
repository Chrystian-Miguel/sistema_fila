package com.GerenciadorDeFila.gerenciador_filas_online.services;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.SetorDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.mapper.SetorMapper;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.SetorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SetorServices {
    

    private final SetorRepository setorRepository;
    private final SetorMapper setorMapper;

    public SetorServices(SetorRepository setorRepository, SetorMapper setorMapper) {
        this.setorRepository = setorRepository;
        this.setorMapper = setorMapper;
    }

    @Transactional(readOnly = true)
    public List<SetorDTO> findAll() {
        return setorRepository.findAll().stream()
                .map(setorMapper::toDTO)
                .collect(Collectors.toList());
    }
}
