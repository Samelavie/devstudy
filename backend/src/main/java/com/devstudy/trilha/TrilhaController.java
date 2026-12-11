package com.devstudy.trilha;

import com.devstudy.seguranca.UsuarioAutenticado;
import com.devstudy.trilha.dto.ReordenarTrilhasRequisicao;
import com.devstudy.trilha.dto.TrilhaRequisicao;
import com.devstudy.trilha.dto.TrilhaResposta;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/trilhas")
public class TrilhaController {

    private final TrilhaService trilhaService;

    public TrilhaController(TrilhaService trilhaService) {
        this.trilhaService = trilhaService;
    }

    @GetMapping
    public List<TrilhaResposta> listar(@AuthenticationPrincipal UsuarioAutenticado usuario) {
        return trilhaService.listar(usuario.getId());
    }

    @GetMapping("/{id}")
    public TrilhaResposta buscar(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        return trilhaService.buscar(usuario.getId(), id);
    }

    @PostMapping
    public ResponseEntity<TrilhaResposta> criar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @Valid @RequestBody TrilhaRequisicao dados) {
        TrilhaResposta criada = trilhaService.criar(usuario.getId(), dados);
        return ResponseEntity.created(URI.create("/api/trilhas/" + criada.id())).body(criada);
    }

    @PutMapping("/{id}")
    public TrilhaResposta atualizar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID id,
            @Valid @RequestBody TrilhaRequisicao dados) {
        return trilhaService.atualizar(usuario.getId(), id, dados);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        trilhaService.excluir(usuario.getId(), id);
    }

    @PatchMapping("/ordem")
    public List<TrilhaResposta> reordenar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @Valid @RequestBody ReordenarTrilhasRequisicao dados) {
        return trilhaService.reordenar(usuario.getId(), dados.ids());
    }
}