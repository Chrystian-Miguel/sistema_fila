package com.GerenciadorDeFila.gerenciador_filas_online.services;

import com.GerenciadorDeFila.gerenciador_filas_online.dto.ServicoDTO;
import com.GerenciadorDeFila.gerenciador_filas_online.infra.exceptions.tratamendoDeErros.RecursoNaoEncontradoException;
import com.GerenciadorDeFila.gerenciador_filas_online.mapper.ServicoMapper;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.SetorRepository;
import com.GerenciadorDeFila.gerenciador_filas_online.repository.ServicoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServicoService {

    private final ServicoRepository servicoRepository;
    private final SetorRepository setorRepository;
    private final ServicoMapper servicoMapper;

    @Transactional(readOnly = true)
    public List<ServicoDTO> findBySetor(Long setorId) {
        if (!setorRepository.existsById(setorId)) {
            throw new RecursoNaoEncontradoException("Setor com ID " + setorId + " não encontrado.");
        }
        return servicoRepository.findBySetorId(setorId).stream()
                .map(servicoMapper::toDTO)
                .collect(Collectors.toList());
    }
}
