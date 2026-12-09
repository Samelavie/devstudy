# DevStudy

Plataforma pessoal de estudos para desenvolvedores: trilhas, módulos, conteúdos,
exercícios, projetos, biblioteca técnica e integração com o Notion.

## Stack

- Back-end: Java 21, Spring Boot 3, Spring Data JPA, Spring Security, Maven
- Front-end: React, TypeScript, Vite, Tailwind CSS
- Banco: PostgreSQL 16 + Flyway
- Infra: Docker e Docker Compose

## Como executar (ambiente atual)

1. Copie o arquivo de variáveis e ajuste os valores:

   cp .env.example .env

2. Suba o banco:

   docker compose up -d

3. Verifique:

   docker compose ps

## Estrutura

- `backend/`: API Spring Boot (etapa 4)
- `frontend/`: aplicação React (etapa 5)