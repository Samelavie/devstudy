package com.devstudy.seguranca;

import com.devstudy.usuario.Perfil;

import java.util.UUID;

public record UsuarioLogadoResposta(UUID id, String nome, String email, Perfil perfil) {
}