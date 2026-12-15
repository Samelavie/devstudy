package com.devstudy.conteudo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ConteudoRequisicao(
        @NotBlank(message = "O título é obrigatório.")
        @Size(max = 200, message = "O título deve ter no máximo 200 caracteres.")
        String titulo,

        @Size(max = 5000, message = "A descrição deve ter no máximo 5000 caracteres.")
        String descricao,

        @Size(max = 50000, message = "A teoria deve ter no máximo 50000 caracteres.")
        String textoTeoria,

        @Size(max = 10000, message = "Os conceitos importantes devem ter no máximo 10000 caracteres.")
        String conceitosImportantes,

        @Size(max = 500, message = "A URL do vídeo deve ter no máximo 500 caracteres.")
        @Pattern(regexp = "^\\s*(https?://\\S+)?\\s*$",
                message = "A URL do vídeo deve começar com http:// ou https://.")
        String urlVideo,

        @Size(max = 150, message = "O canal deve ter no máximo 150 caracteres.")
        String canalVideo,

        @Size(max = 10000, message = "As observações devem ter no máximo 10000 caracteres.")
        String observacoes) {
}