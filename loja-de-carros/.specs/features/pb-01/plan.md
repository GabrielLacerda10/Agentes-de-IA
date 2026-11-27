# PB-01 — Preparar execução local da interface

**Approved**: 2026-11-26 - user: "Aprovo"
**Settled mid-build:** none
**Review:** pendente
**Fix pass:** pendente

## Problem

A equipe ainda não dispõe de um projeto executável para desenvolver e verificar a interface da loja. O backlog registra essa necessidade, mas não fornece medições do custo atual.

Após a entrega, a equipe consegue iniciar localmente uma página demonstrativa e encontra uma base para organizar os próximos itens da interface.

## Shape

O trabalho parte dos requisitos existentes em `BACKLOG.md` e `PRD.md`; não há aplicação existente a reutilizar. Como não há regras de negócio neste item, a verificação alcançará a página renderizada e a execução local.

1. A equipe executa o comando documentado -> `Vite` (door 1) inicia o servidor local.
2. `Vite` -> `React app` (door 1) carrega a página inicial com CSS e conteúdo demonstrativo.
3. `React app` -> navegador apresenta título e mensagem; a estrutura acomoda componentes, estilos e dados locais.

```mermaid
flowchart LR
    A[Equipe] -->|1. comando documentado| B[Vite]
    B -->|2. carrega aplicação| C[React app]
    C -->|3. apresenta página| D[Navegador]
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| aplicação | Criação da base da interface; não existe aplicação anterior neste diretório. |
| stored data | Nada a migrar; não há persistência. |
| readers | Navegador da equipe exibe a página inicial demonstrativa. |

Data: none - não há dados persistidos neste item.

## Surface

None - nothing consumed outside; o servidor de desenvolvimento oferece a página inicial localmente.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Base da interface | React com CSS, conforme AD-001; Vite proposto como ferramenta de desenvolvimento e build, dependências e lockfile versionados. | HTML sem React: não atende à escolha do usuário. Outra ferramenta React: não é a sugestão do PRD para uma base simples. |

- Nothing else in this change is hard to reverse

## Criteria

### S1: Página demonstrativa executável (P1)

A equipe inicia o projeto e visualiza a base responsiva da interface.

**Acceptance Criteria**

1. WHEN a equipe instala os pré-requisitos e executa os comandos documentados THEN o servidor local SHALL iniciar e disponibilizar a página inicial no endereço indicado pelo comando.
2. WHEN uma pessoa abre a página inicial THEN a interface SHALL apresentar um título e uma mensagem curta que identifique o conteúdo como demonstração.
3. WHILE a página é exibida nas larguras de 320, 768 e 1440 pixels a interface SHALL manter título e mensagem legíveis sem rolagem horizontal indevida.
4. The interface SHALL usar HTML semântico e contraste suficiente visando WCAG 2.2 AA.
5. The project SHALL oferecer uma estrutura que permita organizar componentes, estilos e dados locais separadamente.
6. The documentation SHALL informar os pré-requisitos e os comandos necessários para instalar as dependências e iniciar a interface localmente.

## Out of scope

| Excluded | Why |
| --- | --- |
| Vitrine, navegação, chamada inicial, área institucional e rodapé | Pertencem aos itens PB-02 a PB-07. |
| Backend, API, banco de dados e painel | São etapas futuras do backlog. |
| Identidade e conteúdo definitivos da loja | Ainda não foram definidos. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Tecnologia da interface | React e CSS | O usuário disse: “use css e react”. | y |
| Conteúdo inicial | Apenas um título e uma mensagem curta demonstrativa | O usuário disse: “exiba apenas um título e uma mensagem curta para demonstração”. | y |
| Larguras de verificação | 320, 768 e 1440 pixels | O usuário disse: “use os tamanhos para ficar responsivel”, em resposta aos tamanhos propostos. | y |
| Ferramenta de execução e build | Vite | Sugestão do PRD aceita na aprovação do plano. | y |

**Open questions:** none - all resolved or logged above.

## Sources

- [BACKLOG.md](../../../BACKLOG.md) — PB-01 e critérios transversais.
- [PRD.md](../../../PRD.md) — escopo inicial e tecnologias sugeridas.
- [request.md](request.md) — solicitação original.

