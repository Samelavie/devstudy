package com.devstudy.modulo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ModuloRequisicao(
        @NotBlank(message = "O título é obrigatório.")
        @Size(max = 150, message = "O título deve ter no máximo 150 caracteres.")
        String titulo,

        @Size(max = 5000, message = "A descrição deve ter no máximo 5000 caracteres.")
        String descricao) {
}