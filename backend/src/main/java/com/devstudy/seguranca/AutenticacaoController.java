package com.devstudy.seguranca;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AutenticacaoController {

    /**
     * O front chama este endpoint ao iniciar. Ler o token faz o Spring gravar o cookie XSRF-TOKEN,
     * cujo valor deve ser enviado no cabecalho X-XSRF-TOKEN nas requisicoes que alteram dados.
     */
    @GetMapping("/csrf")
    public ResponseEntity<Void> obterCsrf(CsrfToken token) {
        token.getToken();
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public UsuarioLogadoResposta usuarioLogado(@AuthenticationPrincipal UsuarioAutenticado usuario) {
        return new UsuarioLogadoResposta(
                usuario.getId(), usuario.getNome(), usuario.getEmail(), usuario.getPerfil());
    }
}