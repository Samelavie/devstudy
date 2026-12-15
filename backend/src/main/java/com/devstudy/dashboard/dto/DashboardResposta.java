package com.devstudy.dashboard.dto;

import java.util.List;

public record DashboardResposta(
        long trilhas,
        long modulos,
        long modulosEmAndamento,
        long modulosConcluidos,
        long conteudosTotal,
        long conteudosEmAndamento,
        long conteudosConcluidos,
        int percentualGeral,
        List<ProgressoTrilhaResposta> progressoTrilhas,
        List<ConteudoRecenteResposta> continuar,
        List<ConteudoRecenteResposta> recentes) {
}