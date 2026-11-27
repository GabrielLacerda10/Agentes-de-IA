# Exemplo ilustrativo: vitrine de loja

O PRD de exemplo prevê uma landing page com dados locais demonstrativos na etapa inicial; API e painel administrativo ficam para etapas futuras. O trecho abaixo é apenas uma amostra, não um backlog completo.

## PB-01 — Exibir vitrine demonstrativa

- **Etapa e origem:** atual; requisitos RF03 e RF07 do PRD de exemplo.
- **Objetivo:** permitir que visitantes conheçam produtos demonstrativos da loja.
- **Critérios de aceitação:** produtos de um conjunto local são exibidos em cartões com imagem, nome, descrição curta e preço quando aplicável; os dados ficam separados dos componentes visuais; o conteúdo é identificado como demonstrativo.
- **Prioridade:** Alta, conforme RF03; a separação dos dados atende também ao RF07 de prioridade média.
- **Dependências:** nenhuma de outro item; disponibilidade de conteúdo demonstrativo adequado.

## PB-02 — Consultar produtos públicos pela API

- **Etapa e origem:** futura; contrato de API e etapas futuras do PRD de exemplo.
- **Objetivo:** disponibilizar ao cliente uma listagem de produtos ativos.
- **Critérios de aceitação:** a listagem pública retorna somente produtos ativos, na ordem e no formato previstos no contrato, com paginação; entradas inválidas são rejeitadas conforme o contrato.
- **Prioridade:** Alta proposta para a etapa futura, por viabilizar a integração da vitrine.
- **Dependências:** configuração da API e banco com migrações, representada por item próprio no backlog completo; confirmação de contrato e infraestrutura.

O painel, a integração e outros itens necessários devem ser decompostos separadamente em um backlog completo. A prioridade proposta para uma etapa futura não antecipa sua implementação.
