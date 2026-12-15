package com.devstudy.dashboard;

import com.devstudy.dashboard.DashboardRepositorio.ResumoModulo;
import com.devstudy.dashboard.dto.DashboardResposta;
import com.devstudy.dashboard.dto.ProgressoTrilhaResposta;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class DashboardService {

    private static final int LIMITE_CONTINUAR = 3;
    private static final int LIMITE_RECENTES = 5;

    private final DashboardRepositorio repositorio;

    public DashboardService(DashboardRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    @Transactional(readOnly = true)
    public DashboardResposta montar(UUID usuarioId) {
        Map<UUID, AcumuladoTrilha> porTrilha = new LinkedHashMap<>();
        long modulos = 0;
        long modulosEmAndamento = 0;
        long modulosConcluidos = 0;
        long conteudosEmAndamento = 0;

        for (ResumoModulo linha : repositorio.resumirPorModulo(usuarioId)) {
            AcumuladoTrilha trilha = porTrilha.computeIfAbsent(
                    linha.trilhaId(), id -> new AcumuladoTrilha(id, linha.trilhaTitulo()));
            if (linha.moduloId() == null) {
                continue; // trilha sem modulos
            }

            modulos++;
            trilha.modulos++;
            trilha.totalConteudos += linha.totalConteudos();
            trilha.conteudosConcluidos += linha.conteudosConcluidos();

            boolean moduloConcluido = linha.totalConteudos() > 0
                    && linha.conteudosConcluidos() == linha.totalConteudos();
            if (moduloConcluido) {
                modulosConcluidos++;
            } else if (linha.conteudosComProgresso() > 0) {
                modulosEmAndamento++;
            }

            // "Com progresso" inclui os concluidos; o que sobra esta em andamento
            conteudosEmAndamento += linha.conteudosComProgresso() - linha.conteudosConcluidos();
        }

        long conteudosTotal = porTrilha.values().stream().mapToLong(t -> t.totalConteudos).sum();
        long conteudosConcluidos = porTrilha.values().stream().mapToLong(t -> t.conteudosConcluidos).sum();
        int percentualGeral = conteudosTotal == 0
                ? 0
                : (int) Math.round(100.0 * conteudosConcluidos / conteudosTotal);

        List<ProgressoTrilhaResposta> progressoTrilhas = porTrilha.values().stream()
                .map(t -> new ProgressoTrilhaResposta(
                        t.id, t.titulo, t.modulos, t.totalConteudos, t.conteudosConcluidos))
                .toList();

        return new DashboardResposta(
                porTrilha.size(),
                modulos,
                modulosEmAndamento,
                modulosConcluidos,
                conteudosTotal,
                conteudosEmAndamento,
                conteudosConcluidos,
                percentualGeral,
                progressoTrilhas,
                repositorio.buscarRecentes(usuarioId, true, LIMITE_CONTINUAR),
                repositorio.buscarRecentes(usuarioId, false, LIMITE_RECENTES));
    }

    private static final class AcumuladoTrilha {
        private final UUID id;
        private final String titulo;
        private long modulos;
        private long totalConteudos;
        private long conteudosConcluidos;

        private AcumuladoTrilha(UUID id, String titulo) {
            this.id = id;
            this.titulo = titulo;
        }
    }
}