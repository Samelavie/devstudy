package com.devstudy.seguranca;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

/**
 * Escreve erros de seguranca (401/403) no mesmo formato JSON dos demais erros da API.
 * Esses erros acontecem nos filtros, antes de chegar aos controllers,
 * por isso nao passam pelo ManipuladorGlobalExcecoes.
 */
final class RespostaErroSeguranca {

    private RespostaErroSeguranca() {
    }

    static void escrever(HttpServletResponse resposta, HttpStatus status, String titulo, String detalhe)
            throws IOException {
        resposta.setStatus(status.value());
        resposta.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        resposta.setCharacterEncoding(StandardCharsets.UTF_8.name());
        resposta.getWriter().write(
                "{\"title\":\"" + titulo + "\",\"status\":" + status.value()
                        + ",\"detail\":\"" + detalhe + "\"}");
    }
}