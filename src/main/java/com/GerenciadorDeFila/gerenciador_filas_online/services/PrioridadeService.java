package com.GerenciadorDeFila.gerenciador_filas_online.services;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.PrioridadeDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.mapper.PrioridadeMapper;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.PrioridadeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PrioridadeService {

    private final PrioridadeRepository prioridadeRepository;
    private final PrioridadeMapper prioridadeMapper;

    public PrioridadeService(PrioridadeRepository prioridadeRepository, PrioridadeMapper prioridadeMapper) {
        this.prioridadeRepository = prioridadeRepository;
        this.prioridadeMapper = prioridadeMapper;
    }

    @Transactional(readOnly = true)
    public List<PrioridadeDTO> findAll() {
        return prioridadeRepository.findAll().stream()
                .map(prioridadeMapper::toDTO)
                .collect(Collectors.toList());
    }
}