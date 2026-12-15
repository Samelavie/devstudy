package com.devstudy.conteudo;

import com.devstudy.comum.excecao.RecursoNaoEncontradoException;
import com.devstudy.comum.excecao.RegraNegocioException;
import com.devstudy.conteudo.dto.AlterarConclusaoRequisicao;
import com.devstudy.conteudo.dto.AtualizarCheckpointsRequisicao;
import com.devstudy.conteudo.dto.ConteudoRequisicao;
import com.devstudy.conteudo.dto.ConteudoResposta;
import com.devstudy.modulo.Modulo;
import com.devstudy.modulo.ModuloRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ConteudoService {

    // As datas de inicio e conclusao sao "dias" do usuario, nao do servidor
    private static final ZoneId FUSO = ZoneId.of("America/Sao_Paulo");

    private final ConteudoRepository conteudoRepository;
    private final ModuloRepository moduloRepository;

    public ConteudoService(ConteudoRepository conteudoRepository, ModuloRepository moduloRepository) {
        this.conteudoRepository = conteudoRepository;
        this.moduloRepository = moduloRepository;
    }

    @Transactional(readOnly = true)
    public List<ConteudoResposta> listar(UUID usuarioId, UUID moduloId) {
        obterModuloDoUsuario(usuarioId, moduloId);
        return conteudoRepository.findAllByModuloIdOrderByPosicaoAscCriadoEmAsc(moduloId).stream()
                .map(ConteudoResposta::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public ConteudoResposta buscar(UUID usuarioId, UUID id) {
        return ConteudoResposta.de(obterDoUsuario(usuarioId, id));
    }

    @Transactional
    public ConteudoResposta criar(UUID usuarioId, UUID moduloId, ConteudoRequisicao dados) {
        Modulo modulo = obterModuloDoUsuario(usuarioId, moduloId);
        int proximaPosicao = conteudoRepository.buscarMaiorPosicao(moduloId) + 1;
        Conteudo conteudo = new Conteudo(
                modulo,
                dados.titulo().trim(),
                normalizarCurto(dados.descricao()),
                normalizarLongo(dados.textoTeoria()),
                normalizarLongo(dados.conceitosImportantes()),
                normalizarCurto(dados.urlVideo()),
                normalizarCurto(dados.canalVideo()),
                normalizarLongo(dados.observacoes()),
                proximaPosicao);
        return ConteudoResposta.de(conteudoRepository.save(conteudo));
    }

    @Transactional
    public ConteudoResposta atualizar(UUID usuarioId, UUID id, ConteudoRequisicao dados) {
        Conteudo conteudo = obterDoUsuario(usuarioId, id);
        conteudo.atualizar(
                dados.titulo().trim(),
                normalizarCurto(dados.descricao()),
                normalizarLongo(dados.textoTeoria()),
                normalizarLongo(dados.conceitosImportantes()),
                normalizarCurto(dados.urlVideo()),
                normalizarCurto(dados.canalVideo()),
                normalizarLongo(dados.observacoes()));
        return ConteudoResposta.de(conteudo);
    }

    @Transactional
    public void excluir(UUID usuarioId, UUID id) {
        conteudoRepository.delete(obterDoUsuario(usuarioId, id));
    }

    @Transactional
    public ConteudoResposta alterarCheckpoints(UUID usuarioId, UUID id, AtualizarCheckpointsRequisicao dados) {
        boolean nenhumInformado = dados.statusTeoria() == null
                && dados.statusVideo() == null
                && dados.statusAnotacoes() == null
                && dados.statusPratica() == null;
        if (nenhumInformado) {
            throw new RegraNegocioException("Informe ao menos um checkpoint para alterar.");
        }
        Conteudo conteudo = obterDoUsuario(usuarioId, id);
        conteudo.alterarCheckpoints(
                dados.statusTeoria(),
                dados.statusVideo(),
                dados.statusAnotacoes(),
                dados.statusPratica(),
                LocalDate.now(FUSO),
                Instant.now());
        return ConteudoResposta.de(conteudo);
    }

    @Transactional
    public ConteudoResposta alterarConclusao(UUID usuarioId, UUID id, AlterarConclusaoRequisicao dados) {
        Conteudo conteudo = obterDoUsuario(usuarioId, id);
        conteudo.alterarConclusao(dados.concluido(), LocalDate.now(FUSO), Instant.now());
        return ConteudoResposta.de(conteudo);
    }

    /**
     * Recebe os ids de TODOS os conteudos do modulo na nova ordem e regrava as posicoes (0..n-1).
     */
    @Transactional
    public List<ConteudoResposta> reordenar(UUID usuarioId, UUID moduloId, List<UUID> idsNaNovaOrdem) {
        obterModuloDoUsuario(usuarioId, moduloId);
        List<Conteudo> conteudos = conteudoRepository.findAllByModuloIdOrderByPosicaoAscCriadoEmAsc(moduloId);
        Map<UUID, Conteudo> porId = conteudos.stream()
                .collect(Collectors.toMap(Conteudo::getId, Function.identity()));

        Set<UUID> idsUnicos = new HashSet<>(idsNaNovaOrdem);
        boolean listaValida = idsNaNovaOrdem.size() == conteudos.size()
                && idsUnicos.size() == idsNaNovaOrdem.size()
                && porId.keySet().equals(idsUnicos);
        if (!listaValida) {
            throw new RegraNegocioException(
                    "A lista deve conter exatamente todos os conteúdos do módulo, sem repetições.");
        }

        for (int posicao = 0; posicao < idsNaNovaOrdem.size(); posicao++) {
            porId.get(idsNaNovaOrdem.get(posicao)).definirPosicao(posicao);
        }

        return idsNaNovaOrdem.stream()
                .map(porId::get)
                .map(ConteudoResposta::de)
                .toList();
    }

    // Modulo de trilha de outro usuario e tratado como inexistente (nao revela que ele existe)
    private Modulo obterModuloDoUsuario(UUID usuarioId, UUID moduloId) {
        return moduloRepository.findByIdAndTrilhaUsuarioId(moduloId, usuarioId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Módulo não encontrado."));
    }

    // Conteudo de outro usuario tambem e tratado como inexistente
    private Conteudo obterDoUsuario(UUID usuarioId, UUID id) {
        return conteudoRepository.findByIdAndModuloTrilhaUsuarioId(id, usuarioId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Conteúdo não encontrado."));
    }

    // Campos curtos: remove espacos das pontas; vazio vira nulo
    private static String normalizarCurto(String texto) {
        return (texto == null || texto.isBlank()) ? null : texto.trim();
    }

    // Textos longos: preserva a formatacao; so troca "tudo em branco" por nulo
    private static String normalizarLongo(String texto) {
        return (texto == null || texto.isBlank()) ? null : texto;
    }
}