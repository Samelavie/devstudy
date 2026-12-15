package com.devstudy.conteudo;

import com.devstudy.conteudo.dto.AlterarConclusaoRequisicao;
import com.devstudy.conteudo.dto.AtualizarCheckpointsRequisicao;
import com.devstudy.conteudo.dto.ConteudoRequisicao;
import com.devstudy.conteudo.dto.ConteudoResposta;
import com.devstudy.conteudo.dto.ReordenarConteudosRequisicao;
import com.devstudy.seguranca.UsuarioAutenticado;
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
@RequestMapping("/api")
public class ConteudoController {

    private final ConteudoService conteudoService;

    public ConteudoController(ConteudoService conteudoService) {
        this.conteudoService = conteudoService;
    }

    @GetMapping("/modulos/{moduloId}/conteudos")
    public List<ConteudoResposta> listar(
            @AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID moduloId) {
        return conteudoService.listar(usuario.getId(), moduloId);
    }

    @PostMapping("/modulos/{moduloId}/conteudos")
    public ResponseEntity<ConteudoResposta> criar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID moduloId,
            @Valid @RequestBody ConteudoRequisicao dados) {
        ConteudoResposta criado = conteudoService.criar(usuario.getId(), moduloId, dados);
        return ResponseEntity.created(URI.create("/api/conteudos/" + criado.id())).body(criado);
    }

    @PatchMapping("/modulos/{moduloId}/conteudos/ordem")
    public List<ConteudoResposta> reordenar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID moduloId,
            @Valid @RequestBody ReordenarConteudosRequisicao dados) {
        return conteudoService.reordenar(usuario.getId(), moduloId, dados.ids());
    }

    @GetMapping("/conteudos/{id}")
    public ConteudoResposta buscar(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        return conteudoService.buscar(usuario.getId(), id);
    }

    @PutMapping("/conteudos/{id}")
    public ConteudoResposta atualizar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID id,
            @Valid @RequestBody ConteudoRequisicao dados) {
        return conteudoService.atualizar(usuario.getId(), id, dados);
    }

    @DeleteMapping("/conteudos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        conteudoService.excluir(usuario.getId(), id);
    }

    @PatchMapping("/conteudos/{id}/checkpoints")
    public ConteudoResposta alterarCheckpoints(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID id,
            @RequestBody AtualizarCheckpointsRequisicao dados) {
        return conteudoService.alterarCheckpoints(usuario.getId(), id, dados);
    }

    @PatchMapping("/conteudos/{id}/conclusao")
    public ConteudoResposta alterarConclusao(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID id,
            @Valid @RequestBody AlterarConclusaoRequisicao dados) {
        return conteudoService.alterarConclusao(usuario.getId(), id, dados);
    }
}