package com.devstudy.modulo.dto;

/**
 * Quantos itens serao apagados em cascata se a trilha for excluida.
 */
public record ImpactoExclusaoTrilhaResposta(long modulos, long conteudos) {
}