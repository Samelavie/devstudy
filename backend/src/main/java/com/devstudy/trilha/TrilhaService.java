package com.devstudy.trilha;

import com.devstudy.comum.excecao.RecursoNaoEncontradoException;
import com.devstudy.comum.excecao.RegraNegocioException;
import com.devstudy.trilha.dto.TrilhaRequisicao;
import com.devstudy.trilha.dto.TrilhaResposta;
import com.devstudy.usuario.Usuario;
import com.devstudy.usuario.UsuarioRepository;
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
public class TrilhaService {

    private final TrilhaRepository trilhaRepository;
    private final UsuarioRepository usuarioRepository;

    public TrilhaService(TrilhaRepository trilhaRepository, UsuarioRepository usuarioRepository) {
        this.trilhaRepository = trilhaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<TrilhaResposta> listar(UUID usuarioId) {
        return trilhaRepository.findAllByUsuarioIdOrderByPosicaoAscCriadoEmAsc(usuarioId).stream()
                .map(TrilhaResposta::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public TrilhaResposta buscar(UUID usuarioId, UUID id) {
        return TrilhaResposta.de(obterDoUsuario(usuarioId, id));
    }

    @Transactional
    public TrilhaResposta criar(UUID usuarioId, TrilhaRequisicao dados) {
        Usuario dono = usuarioRepository.getReferenceById(usuarioId);
        int proximaPosicao = trilhaRepository.buscarMaiorPosicao(usuarioId) + 1;
        Trilha trilha = new Trilha(dono, dados.titulo().trim(), normalizar(dados.descricao()), proximaPosicao);
        return TrilhaResposta.de(trilhaRepository.save(trilha));
    }

    @Transactional
    public TrilhaResposta atualizar(UUID usuarioId, UUID id, TrilhaRequisicao dados) {
        Trilha trilha = obterDoUsuario(usuarioId, id);
        trilha.atualizar(dados.titulo().trim(), normalizar(dados.descricao()));
        return TrilhaResposta.de(trilha);
    }

    @Transactional
    public void excluir(UUID usuarioId, UUID id) {
        trilhaRepository.delete(obterDoUsuario(usuarioId, id));
    }

    /**
     * Recebe os ids de TODAS as trilhas do usuario na nova ordem e regrava as posicoes (0..n-1).
     */
    @Transactional
    public List<TrilhaResposta> reordenar(UUID usuarioId, List<UUID> idsNaNovaOrdem) {
        List<Trilha> trilhas = trilhaRepository.findAllByUsuarioIdOrderByPosicaoAscCriadoEmAsc(usuarioId);
        Map<UUID, Trilha> porId = trilhas.stream()
                .collect(Collectors.toMap(Trilha::getId, Function.identity()));

        Set<UUID> idsUnicos = new HashSet<>(idsNaNovaOrdem);
        boolean listaValida = idsNaNovaOrdem.size() == trilhas.size()
                && idsUnicos.size() == idsNaNovaOrdem.size()
                && porId.keySet().equals(idsUnicos);
        if (!listaValida) {
            throw new RegraNegocioException(
                    "A lista deve conter exatamente todas as suas trilhas, sem repetições.");
        }

        for (int posicao = 0; posicao < idsNaNovaOrdem.size(); posicao++) {
            porId.get(idsNaNovaOrdem.get(posicao)).definirPosicao(posicao);
        }

        return idsNaNovaOrdem.stream()
                .map(porId::get)
                .map(TrilhaResposta::de)
                .toList();
    }

    // Trilha de outro usuario e tratada como inexistente (nao revela que ela existe)
    private Trilha obterDoUsuario(UUID usuarioId, UUID id) {
        return trilhaRepository.findByIdAndUsuarioId(id, usuarioId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Trilha não encontrada."));
    }

    private static String normalizar(String texto) {
        return (texto == null || texto.isBlank()) ? null : texto.trim();
    }
}