package com.GerenciadorDeFila.gerenciador_filas_online.services;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.CaixaDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.infra.exceptions.tratamendoDeErros.RecursoNaoEncontradoException;
import com.GerenciadorDeFila.gerenciador_filas_online.mapper.CaixaMapper;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.CaixaRepository;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.SetorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CaixaService {





    private final CaixaRepository caixaRepository;
    private final SetorRepository setorRepository;
    private final CaixaMapper caixaMapper;

  

    public CaixaService(CaixaRepository caixaRepository, SetorRepository setorRepository, CaixaMapper caixaMapper) {

        this.caixaRepository = caixaRepository;
        this.setorRepository = setorRepository;
        this.caixaMapper = caixaMapper;
    }

    @Transactional(readOnly = true)
    public List<CaixaDTO> findBySetor(Long setorId) {
        if (!setorRepository.existsById(setorId)) {
            throw new RecursoNaoEncontradoException("Setor com ID " + setorId + " não encontrado.");
        }
        return caixaRepository.findBySetorId(setorId).stream()
                .map(caixaMapper::toDTO)
                .collect(Collectors.toList());
    }
}
