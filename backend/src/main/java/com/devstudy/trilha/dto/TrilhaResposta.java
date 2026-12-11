package com.devstudy.trilha.dto;

import com.devstudy.trilha.Trilha;

import java.time.Instant;
import java.util.UUID;

public record TrilhaResposta(
        UUID id,
        String titulo,
        String descricao,
        int posicao,
        Instant criadoEm,
        Instant atualizadoEm) {

    public static TrilhaResposta de(Trilha trilha) {
        return new TrilhaResposta(
                trilha.getId(),
                trilha.getTitulo(),
                trilha.getDescricao(),
                trilha.getPosicao(),
                trilha.getCriadoEm(),
                trilha.getAtualizadoEm());
    }
}