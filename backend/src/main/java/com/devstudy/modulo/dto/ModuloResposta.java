package com.devstudy.modulo.dto;

import com.devstudy.modulo.Modulo;

import java.time.Instant;
import java.util.UUID;

public record ModuloResposta(
        UUID id,
        UUID trilhaId,
        String titulo,
        String descricao,
        int posicao,
        Instant criadoEm,
        Instant atualizadoEm) {

    public static ModuloResposta de(Modulo modulo) {
        return new ModuloResposta(
                modulo.getId(),
                modulo.getTrilha().getId(),
                modulo.getTitulo(),
                modulo.getDescricao(),
                modulo.getPosicao(),
                modulo.getCriadoEm(),
                modulo.getAtualizadoEm());
    }
}