package com.devstudy.dashboard.dto;

import java.time.Instant;
import java.util.UUID;

/**
 * Um conteudo mexido recentemente, com o caminho (modulo e trilha) para a tela criar o link.
 */
public record ConteudoRecenteResposta(
        UUID id,
        String titulo,
        boolean concluido,
        Instant ultimoAcessoEm,
        UUID moduloId,
        String moduloTitulo,
        UUID trilhaId,
        String trilhaTitulo) {
}