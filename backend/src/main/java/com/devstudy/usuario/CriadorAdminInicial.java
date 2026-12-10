package com.devstudy.usuario;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Cria o usuario inicial (ADMIN) na subida da aplicacao, lendo ADMIN_NAME, ADMIN_EMAIL e
 * ADMIN_PASSWORD do ambiente. So age quando nao existe nenhum usuario; nunca altera um usuario existente.
 */
@Component
public class CriadorAdminInicial implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(CriadorAdminInicial.class);
    private static final int TAMANHO_MINIMO_SENHA = 10;

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final String nome;
    private final String email;
    private final String senha;

    public CriadorAdminInicial(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            @Value("${devstudy.admin.nome:}") String nome,
            @Value("${devstudy.admin.email:}") String email,
            @Value("${devstudy.admin.senha:}") String senha) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (usuarioRepository.count() > 0) {
            return;
        }
        if (email.isBlank() || senha.isBlank()) {
            log.warn("Nenhum usuário cadastrado e ADMIN_EMAIL/ADMIN_PASSWORD não definidos no .env. "
                    + "Defina-os e reinicie para criar o usuário inicial.");
            return;
        }
        if (senha.length() < TAMANHO_MINIMO_SENHA) {
            throw new IllegalStateException(
                    "ADMIN_PASSWORD deve ter pelo menos " + TAMANHO_MINIMO_SENHA + " caracteres.");
        }
        String nomeFinal = nome.isBlank() ? "Administrador" : nome;
        usuarioRepository.save(new Usuario(nomeFinal, email, passwordEncoder.encode(senha), Perfil.ADMIN));
        log.info("Usuário administrador inicial criado.");
    }
}