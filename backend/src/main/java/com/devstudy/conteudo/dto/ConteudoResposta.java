package com.devstudy.conteudo.dto;

import com.devstudy.conteudo.Conteudo;
import com.devstudy.conteudo.StatusEstudo;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record ConteudoResposta(
        UUID id,
        UUID moduloId,
        String titulo,
        String descricao,
        String textoTeoria,
        String conceitosImportantes,
        String urlVideo,
        String canalVideo,
        String observacoes,
        StatusEstudo statusTeoria,
        StatusEstudo statusVideo,
        StatusEstudo statusAnotacoes,
        StatusEstudo statusPratica,
        boolean concluido,
        LocalDate dataInicio,
        LocalDate dataConclusao,
        Instant ultimoAcessoEm,
        int posicao,
        Instant criadoEm,
        Instant atualizadoEm) {

    public static ConteudoResposta de(Conteudo conteudo) {
        return new ConteudoResposta(
                conteudo.getId(),
                conteudo.getModulo().getId(),
                conteudo.getTitulo(),
                conteudo.getDescricao(),
                conteudo.getTextoTeoria(),
                conteudo.getConceitosImportantes(),
                conteudo.getUrlVideo(),
                conteudo.getCanalVideo(),
                conteudo.getObservacoes(),
                conteudo.getStatusTeoria(),
                conteudo.getStatusVideo(),
                conteudo.getStatusAnotacoes(),
                conteudo.getStatusPratica(),
                conteudo.isConcluido(),
                conteudo.getDataInicio(),
                conteudo.getDataConclusao(),
                conteudo.getUltimoAcessoEm(),
                conteudo.getPosicao(),
                conteudo.getCriadoEm(),
                conteudo.getAtualizadoEm());
    }
}