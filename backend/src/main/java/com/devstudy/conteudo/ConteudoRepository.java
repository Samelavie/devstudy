package com.devstudy.conteudo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ConteudoRepository extends JpaRepository<Conteudo, UUID> {

    List<Conteudo> findAllByModuloIdOrderByPosicaoAscCriadoEmAsc(UUID moduloId);

    // O dono do conteudo e o dono da trilha do modulo
    Optional<Conteudo> findByIdAndModuloTrilhaUsuarioId(UUID id, UUID usuarioId);

    @Query("select coalesce(max(c.posicao), -1) from Conteudo c where c.modulo.id = :moduloId")
    Integer buscarMaiorPosicao(@Param("moduloId") UUID moduloId);
}