package com.devstudy.dashboard;

import com.devstudy.dashboard.dto.ConteudoRecenteResposta;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Repository
public class DashboardRepositorio {

    // Conteudo "com progresso": concluido ou com algum dos 4 checkpoints ja iniciado
    private static final String COM_PROGRESSO = """
            c.concluido = true
            or c.statusTeoria <> com.devstudy.conteudo.StatusEstudo.NAO_INICIADO
            or c.statusVideo <> com.devstudy.conteudo.StatusEstudo.NAO_INICIADO
            or c.statusAnotacoes <> com.devstudy.conteudo.StatusEstudo.NAO_INICIADO
            or c.statusPratica <> com.devstudy.conteudo.StatusEstudo.NAO_INICIADO
            """;

    /**
     * Uma linha por modulo. Trilha sem modulos vem com moduloId nulo (e contagens zeradas).
     */
    public record ResumoModulo(
            UUID trilhaId,
            String trilhaTitulo,
            UUID moduloId,
            long totalConteudos,
            long conteudosConcluidos,
            long conteudosComProgresso) {
    }

    @PersistenceContext
    private EntityManager entityManager;

    public List<ResumoModulo> resumirPorModulo(UUID usuarioId) {
        String jpql = """
                select t.id, t.titulo, m.id, count(c.id),
                       sum(case when c.concluido = true then 1 else 0 end),
                       sum(case when (%s) then 1 else 0 end)
                from Trilha t
                left join Modulo m on m.trilha.id = t.id
                left join Conteudo c on c.modulo.id = m.id
                where t.usuario.id = :usuarioId
                group by t.id, t.titulo, t.posicao, t.criadoEm, m.id
                order by t.posicao, t.criadoEm
                """.formatted(COM_PROGRESSO);

        return entityManager.createQuery(jpql, Object[].class)
                .setParameter("usuarioId", usuarioId)
                .getResultList().stream()
                .map(linha -> new ResumoModulo(
                        (UUID) linha[0],
                        (String) linha[1],
                        (UUID) linha[2],
                        numero(linha[3]),
                        numero(linha[4]),
                        numero(linha[5])))
                .toList();
    }

    /**
     * Conteudos mexidos por ultimo (checkpoint ou conclusao), do mais recente para o mais antigo.
     */
    public List<ConteudoRecenteResposta> buscarRecentes(UUID usuarioId, boolean apenasNaoConcluidos, int limite) {
        String filtro = apenasNaoConcluidos ? "and c.concluido = false" : "";
        String jpql = """
                select c.id, c.titulo, c.concluido, c.ultimoAcessoEm, m.id, m.titulo, t.id, t.titulo
                from Conteudo c
                join c.modulo m
                join m.trilha t
                where t.usuario.id = :usuarioId
                  and c.ultimoAcessoEm is not null
                  %s
                order by c.ultimoAcessoEm desc
                """.formatted(filtro);

        return entityManager.createQuery(jpql, Object[].class)
                .setParameter("usuarioId", usuarioId)
                .setMaxResults(limite)
                .getResultList().stream()
                .map(linha -> new ConteudoRecenteResposta(
                        (UUID) linha[0],
                        (String) linha[1],
                        (Boolean) linha[2],
                        (Instant) linha[3],
                        (UUID) linha[4],
                        (String) linha[5],
                        (UUID) linha[6],
                        (String) linha[7]))
                .toList();
    }

    private static long numero(Object valor) {
        return valor == null ? 0L : ((Number) valor).longValue();
    }
}