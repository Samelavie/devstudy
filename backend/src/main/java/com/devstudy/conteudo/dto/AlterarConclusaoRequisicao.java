package com.devstudy.conteudo.dto;

import jakarta.validation.constraints.NotNull;

public record AlterarConclusaoRequisicao(
        @NotNull(message = "Informe se o conteúdo está concluído.")
        Boolean concluido) {
}