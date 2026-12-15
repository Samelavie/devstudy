package com.devstudy.conteudo.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;
import java.util.UUID;

public record ReordenarConteudosRequisicao(
        @NotEmpty(message = "Informe a lista de conteúdos na nova ordem.")
        List<@NotNull(message = "A lista não pode ter itens vazios.") UUID> ids) {
}