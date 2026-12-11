package com.devstudy.trilha;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TrilhaRepository extends JpaRepository<Trilha, UUID> {

    List<Trilha> findAllByUsuarioIdOrderByPosicaoAscCriadoEmAsc(UUID usuarioId);

    Optional<Trilha> findByIdAndUsuarioId(UUID id, UUID usuarioId);

    @Query("select coalesce(max(t.posicao), -1) from Trilha t where t.usuario.id = :usuarioId")
    Integer buscarMaiorPosicao(@Param("usuarioId") UUID usuarioId);
}