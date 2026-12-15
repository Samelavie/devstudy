package com.devstudy.dashboard.dto;

import java.util.UUID;

public record ProgressoTrilhaResposta(
        UUID id,
        String titulo,
        long modulos,
        long totalConteudos,
        long conteudosConcluidos) {
}