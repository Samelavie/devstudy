-- V1: usuarios (autenticacao e dono dos dados)

CREATE TABLE usuarios (
    id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    nome          varchar(120) NOT NULL,
    email         varchar(255) NOT NULL,
    senha_hash    varchar(255) NOT NULL,
    perfil        varchar(20)  NOT NULL DEFAULT 'USUARIO',
    criado_em     timestamptz  NOT NULL DEFAULT now(),
    atualizado_em timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT ck_usuarios_perfil CHECK (perfil IN ('ADMIN', 'USUARIO'))
);

CREATE UNIQUE INDEX uk_usuarios_email_lower ON usuarios (lower(email));