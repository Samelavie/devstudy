package com.devstudy.dashboard;

import com.devstudy.dashboard.dto.DashboardResposta;
import com.devstudy.seguranca.UsuarioAutenticado;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResposta obter(@AuthenticationPrincipal UsuarioAutenticado usuario) {
        return dashboardService.montar(usuario.getId());
    }
}