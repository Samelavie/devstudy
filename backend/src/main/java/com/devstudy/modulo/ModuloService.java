package com.devstudy.modulo;

import com.devstudy.comum.excecao.RecursoNaoEncontradoException;
import com.devstudy.comum.excecao.RegraNegocioException;
import com.devstudy.modulo.dto.ImpactoExclusaoTrilhaResposta;
import com.devstudy.modulo.dto.ModuloRequisicao;
import com.devstudy.modulo.dto.ModuloResposta;
import com.devstudy.trilha.Trilha;
import com.devstudy.trilha.TrilhaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ModuloService {

    private final ModuloRepository moduloRepository;
    private final TrilhaRepository trilhaRepository;

    public ModuloService(ModuloRepository moduloRepository, TrilhaRepository trilhaRepository) {
        this.moduloRepository = moduloRepository;
        this.trilhaRepository = trilhaRepository;
    }

    @Transactional(readOnly = true)
    public List<ModuloResposta> listar(UUID usuarioId, UUID trilhaId) {
        obterTrilhaDoUsuario(usuarioId, trilhaId);
        return moduloRepository.findAllByTrilhaIdOrderByPosicaoAscCriadoEmAsc(trilhaId).stream()
                .map(ModuloResposta::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public ModuloResposta buscar(UUID usuarioId, UUID id) {
        return ModuloResposta.de(obterDoUsuario(usuarioId, id));
    }

    @Transactional
    public ModuloResposta criar(UUID usuarioId, UUID trilhaId, ModuloRequisicao dados) {
        Trilha trilha = obterTrilhaDoUsuario(usuarioId, trilhaId);
        int proximaPosicao = moduloRepository.buscarMaiorPosicao(trilhaId) + 1;
        Modulo modulo = new Modulo(trilha, dados.titulo().trim(), normalizar(dados.descricao()), proximaPosicao);
        return ModuloResposta.de(moduloRepository.save(modulo));
    }

    @Transactional
    public ModuloResposta atualizar(UUID usuarioId, UUID id, ModuloRequisicao dados) {
        Modulo modulo = obterDoUsuario(usuarioId, id);
        modulo.atualizar(dados.titulo().trim(), normalizar(dados.descricao()));
        return ModuloResposta.de(modulo);
    }

    @Transactional
    public void excluir(UUID usuarioId, UUID id) {
        moduloRepository.delete(obterDoUsuario(usuarioId, id));
    }

    /**
     * Recebe os ids de TODOS os modulos da trilha na nova ordem e regrava as posicoes (0..n-1).
     */
    @Transactional
    public List<ModuloResposta> reordenar(UUID usuarioId, UUID trilhaId, List<UUID> idsNaNovaOrdem) {
        obterTrilhaDoUsuario(usuarioId, trilhaId);
        List<Modulo> modulos = moduloRepository.findAllByTrilhaIdOrderByPosicaoAscCriadoEmAsc(trilhaId);
        Map<UUID, Modulo> porId = modulos.stream()
                .collect(Collectors.toMap(Modulo::getId, Function.identity()));

        Set<UUID> idsUnicos = new HashSet<>(idsNaNovaOrdem);
        boolean listaValida = idsNaNovaOrdem.size() == modulos.size()
                && idsUnicos.size() == idsNaNovaOrdem.size()
                && porId.keySet().equals(idsUnicos);
        if (!listaValida) {
            throw new RegraNegocioException(
                    "A lista deve conter exatamente todos os módulos da trilha, sem repetições.");
        }

        for (int posicao = 0; posicao < idsNaNovaOrdem.size(); posicao++) {
            porId.get(idsNaNovaOrdem.get(posicao)).definirPosicao(posicao);
        }

        return idsNaNovaOrdem.stream()
                .map(porId::get)
                .map(ModuloResposta::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public ImpactoExclusaoTrilhaResposta impactoExclusaoTrilha(UUID usuarioId, UUID trilhaId) {
        obterTrilhaDoUsuario(usuarioId, trilhaId);
        return new ImpactoExclusaoTrilhaResposta(
                moduloRepository.countByTrilhaId(trilhaId),
                moduloRepository.contarConteudosDaTrilha(trilhaId));
    }

    // Trilha de outro usuario e tratada como inexistente (nao revela que ela existe)
    private Trilha obterTrilhaDoUsuario(UUID usuarioId, UUID trilhaId) {
        return trilhaRepository.findByIdAndUsuarioId(trilhaId, usuarioId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Trilha não encontrada."));
    }

    // Modulo de trilha de outro usuario tambem e tratado como inexistente
    private Modulo obterDoUsuario(UUID usuarioId, UUID id) {
        return moduloRepository.findByIdAndTrilhaUsuarioId(id, usuarioId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Módulo não encontrado."));
    }

    private static String normalizar(String texto) {
        return (texto == null || texto.isBlank()) ? null : texto.trim();
    }
}