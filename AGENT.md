# Especificações do Projeto: Gerenciador de Filas Online

## 1. Visão Geral
O **Gerenciador de Filas Online** é um sistema desenvolvido para organizar, controlar e otimizar o fluxo de chamadas e atendimentos. Ele permite que os clientes retirem senhas e acompanhem sua posição, enquanto os atendentes realizam a chamada e o gerenciamento das filas de forma digital.

## 2. Stack Tecnológico
- **Linguagem:** Java
- **Framework:** Spring Boot
- **Banco de Dados:** Relacional (MySQL/PostgreSQL)
- **Migrações de Banco:** Flyway (`src/main/resources/db/migration/`)
- **Segurança:** Spring Security (com senhas criptografadas via BCrypt)
- **Padrão de IDs:** UUIDs (`CHAR(36)`) para maior segurança e escalabilidade.

## 3. Atores do Sistema (Roles)
O sistema possui diferentes níveis de acesso baseados na coluna `role` da tabela de `usuarios`:
- **ADMIN:** Possui acesso irrestrito. Pode criar/editar filas, gerenciar usuários (adicionar novos atendentes) e visualizar relatórios do sistema.
- **ATENDENTE:** Responsável por interagir com a fila. Pode chamar a próxima senha, iniciar atendimento, pausar ou finalizar.
- **CLIENTE (Opcional):** Usuário final que interage com o sistema apenas para retirar uma senha e acompanhar o painel de chamadas.

## 4. Entidades Principais (Domain)
- **Usuario:** Classe base para gerenciar o acesso e autenticação no sistema. Contém dados como `id`, `nome`, `email`, `senha`, `ativo` e `role`.
- **Atendente:** Dependendo da complexidade, pode utilizar a base do Usuário ou ser uma entidade própria com informações extras (guichê, departamento).
- **Fila:** Representa um serviço ou departamento específico (ex: "Caixa", "Triagem", "Suporte").
- **Ticket/Senha:** O registro de um cliente na fila. Deve conter o status atual (AGUARDANDO, EM_ATENDIMENTO, FINALIZADO, CANCELADO), horários de emissão e de atendimento.

## 5. Regras de Negócio e Convenções
1. **Migrations:** Toda alteração no esquema do banco de dados DEVE ser feita exclusivamente via scripts do Flyway (`V1__, V2__, etc.`). Nenhuma tabela deve ser criada automaticamente pelo Hibernate (`spring.jpa.hibernate.ddl-auto=validate` ou `none`).
2. **Segurança de Senhas:** Nenhuma senha trafega ou é armazenada em texto puro. O hash BCrypt é mandatório.
3. **Soft Delete:** Ao invés de deletar usuários ou registros sensíveis fisicamente do banco, utiliza-se a inativação via coluna booleana (ex: `ativo = FALSE`).
4. **Auditoria:** Tabelas importantes devem conter colunas de rastreio de tempo, como `created_at` e `updated_at`.
 toda injeção de dependencia tem que ser feita via contrutor
