-- V2: trilhas de estudo e modulos

CREATE TABLE trilhas (
    id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id    uuid         NOT NULL,
    titulo        varchar(150) NOT NULL,
    descricao     text,
    posicao       integer      NOT NULL DEFAULT 0,
    criado_em     timestamptz  NOT NULL DEFAULT now(),
    atualizado_em timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT fk_trilhas_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
);

CREATE INDEX idx_trilhas_usuario_posicao ON trilhas (usuario_id, posicao);

CREATE TABLE modulos (
    id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    trilha_id     uuid         NOT NULL,
    titulo        varchar(150) NOT NULL,
    descricao     text,
    posicao       integer      NOT NULL DEFAULT 0,
    criado_em     timestamptz  NOT NULL DEFAULT now(),
    atualizado_em timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT fk_modulos_trilha
        FOREIGN KEY (trilha_id) REFERENCES trilhas (id) ON DELETE CASCADE
);

CREATE INDEX idx_modulos_trilha_posicao ON modulos (trilha_id, posicao);