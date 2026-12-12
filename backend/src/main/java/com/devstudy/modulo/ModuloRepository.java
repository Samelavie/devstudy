package com.devstudy.modulo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ModuloRepository extends JpaRepository<Modulo, UUID> {

    List<Modulo> findAllByTrilhaIdOrderByPosicaoAscCriadoEmAsc(UUID trilhaId);

    // O dono do modulo e o dono da trilha
    Optional<Modulo> findByIdAndTrilhaUsuarioId(UUID id, UUID usuarioId);

    @Query("select coalesce(max(m.posicao), -1) from Modulo m where m.trilha.id = :trilhaId")
    Integer buscarMaiorPosicao(@Param("trilhaId") UUID trilhaId);

    long countByTrilhaId(UUID trilhaId);

    // Consulta nativa: a entidade de conteudos ainda nao existe, mas a tabela ja existe
    @Query(value = "select count(*) from conteudos c join modulos m on m.id = c.modulo_id "
            + "where m.trilha_id = :trilhaId", nativeQuery = true)
    long contarConteudosDaTrilha(@Param("trilhaId") UUID trilhaId);
}