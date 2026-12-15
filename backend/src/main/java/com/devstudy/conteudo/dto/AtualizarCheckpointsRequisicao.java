package com.devstudy.conteudo.dto;

import com.devstudy.conteudo.StatusEstudo;

/**
 * Todos os campos sao opcionais: so os checkpoints enviados sao alterados.
 */
public record AtualizarCheckpointsRequisicao(
        StatusEstudo statusTeoria,
        StatusEstudo statusVideo,
        StatusEstudo statusAnotacoes,
        StatusEstudo statusPratica) {
}