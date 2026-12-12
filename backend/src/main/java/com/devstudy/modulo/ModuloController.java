package com.devstudy.modulo;

import com.devstudy.modulo.dto.ImpactoExclusaoTrilhaResposta;
import com.devstudy.modulo.dto.ModuloRequisicao;
import com.devstudy.modulo.dto.ModuloResposta;
import com.devstudy.modulo.dto.ReordenarModulosRequisicao;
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
public class ModuloController {

    private final ModuloService moduloService;

    public ModuloController(ModuloService moduloService) {
        this.moduloService = moduloService;
    }

    @GetMapping("/trilhas/{trilhaId}/modulos")
    public List<ModuloResposta> listar(
            @AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID trilhaId) {
        return moduloService.listar(usuario.getId(), trilhaId);
    }

    @PostMapping("/trilhas/{trilhaId}/modulos")
    public ResponseEntity<ModuloResposta> criar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID trilhaId,
            @Valid @RequestBody ModuloRequisicao dados) {
        ModuloResposta criado = moduloService.criar(usuario.getId(), trilhaId, dados);
        return ResponseEntity.created(URI.create("/api/modulos/" + criado.id())).body(criado);
    }

    @PatchMapping("/trilhas/{trilhaId}/modulos/ordem")
    public List<ModuloResposta> reordenar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID trilhaId,
            @Valid @RequestBody ReordenarModulosRequisicao dados) {
        return moduloService.reordenar(usuario.getId(), trilhaId, dados.ids());
    }

    @GetMapping("/trilhas/{trilhaId}/impacto-exclusao")
    public ImpactoExclusaoTrilhaResposta impactoExclusaoTrilha(
            @AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID trilhaId) {
        return moduloService.impactoExclusaoTrilha(usuario.getId(), trilhaId);
    }

    @GetMapping("/modulos/{id}")
    public ModuloResposta buscar(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        return moduloService.buscar(usuario.getId(), id);
    }

    @PutMapping("/modulos/{id}")
    public ModuloResposta atualizar(
            @AuthenticationPrincipal UsuarioAutenticado usuario,
            @PathVariable UUID id,
            @Valid @RequestBody ModuloRequisicao dados) {
        return moduloService.atualizar(usuario.getId(), id, dados);
    }

    @DeleteMapping("/modulos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@AuthenticationPrincipal UsuarioAutenticado usuario, @PathVariable UUID id) {
        moduloService.excluir(usuario.getId(), id);
    }
}