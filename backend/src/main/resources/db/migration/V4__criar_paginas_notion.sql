-- V4: vinculo entre conteudo e pagina de anotacao no Notion (0 ou 1 por conteudo)

CREATE TABLE paginas_notion (
    id                   uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
    conteudo_id          uuid         NOT NULL,
    id_pagina_notion     varchar(64)  NOT NULL,
    url                  varchar(500) NOT NULL,
    titulo               varchar(500),
    editada_no_notion_em timestamptz,
    sincronizada_em      timestamptz,
    criado_em            timestamptz  NOT NULL DEFAULT now(),
    atualizado_em        timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT fk_paginas_notion_conteudo
        FOREIGN KEY (conteudo_id) REFERENCES conteudos (id) ON DELETE CASCADE,
    CONSTRAINT uk_paginas_notion_conteudo UNIQUE (conteudo_id),
    CONSTRAINT uk_paginas_notion_id_pagina UNIQUE (id_pagina_notion)
);