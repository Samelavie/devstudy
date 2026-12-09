-- V3: conteudos (4 checkpoints independentes + conclusao explicita)
-- Valores dos checkpoints: NAO_INICIADO, EM_ANDAMENTO, CONCLUIDO

CREATE TABLE conteudos (
    id                    uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    modulo_id             uuid         NOT NULL,
    titulo                varchar(200) NOT NULL,
    descricao             text,
    texto_teoria          text,
    conceitos_importantes text,
    url_video             varchar(500),
    canal_video           varchar(150),
    observacoes           text,
    status_teoria         varchar(20)  NOT NULL DEFAULT 'NAO_INICIADO',
    status_video          varchar(20)  NOT NULL DEFAULT 'NAO_INICIADO',
    status_anotacoes      varchar(20)  NOT NULL DEFAULT 'NAO_INICIADO',
    status_pratica        varchar(20)  NOT NULL DEFAULT 'NAO_INICIADO',
    concluido             boolean      NOT NULL DEFAULT false,
    data_inicio           date,
    data_conclusao        date,
    ultimo_acesso_em      timestamptz,
    posicao               integer      NOT NULL DEFAULT 0,
    criado_em             timestamptz  NOT NULL DEFAULT now(),
    atualizado_em         timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT fk_conteudos_modulo
        FOREIGN KEY (modulo_id) REFERENCES modulos (id) ON DELETE CASCADE,
    CONSTRAINT ck_conteudos_status_teoria
        CHECK (status_teoria IN ('NAO_INICIADO', 'EM_ANDAMENTO', 'CONCLUIDO')),
    CONSTRAINT ck_conteudos_status_video
        CHECK (status_video IN ('NAO_INICIADO', 'EM_ANDAMENTO', 'CONCLUIDO')),
    CONSTRAINT ck_conteudos_status_anotacoes
        CHECK (status_anotacoes IN ('NAO_INICIADO', 'EM_ANDAMENTO', 'CONCLUIDO')),
    CONSTRAINT ck_conteudos_status_pratica
        CHECK (status_pratica IN ('NAO_INICIADO', 'EM_ANDAMENTO', 'CONCLUIDO')),
    CONSTRAINT ck_conteudos_datas
        CHECK (data_inicio IS NULL OR data_conclusao IS NULL OR data_conclusao >= data_inicio),
    CONSTRAINT ck_conteudos_data_conclusao
        CHECK (concluido = true OR data_conclusao IS NULL)
);

CREATE INDEX idx_conteudos_modulo_posicao ON conteudos (modulo_id, posicao);
CREATE INDEX idx_conteudos_ultimo_acesso ON conteudos (ultimo_acesso_em DESC)
    WHERE ultimo_acesso_em IS NOT NULL;

CREATE TABLE exemplos_codigo (
    id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    conteudo_id   uuid         NOT NULL,
    titulo        varchar(150),
    linguagem     varchar(50)  NOT NULL,
    codigo        text         NOT NULL,
    posicao       integer      NOT NULL DEFAULT 0,
    criado_em     timestamptz  NOT NULL DEFAULT now(),
    atualizado_em timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT fk_exemplos_codigo_conteudo
        FOREIGN KEY (conteudo_id) REFERENCES conteudos (id) ON DELETE CASCADE
);

CREATE INDEX idx_exemplos_codigo_conteudo_posicao
    ON exemplos_codigo (conteudo_id, posicao);