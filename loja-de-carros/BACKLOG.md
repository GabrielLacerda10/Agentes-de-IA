# Product Backlog — Landing page de produtos para loja

**Fonte:** [PRD.md](PRD.md), proposta inicial. Este backlog é um planejamento; não autoriza a implementação das etapas futuras. Cada item pode ser detalhado individualmente antes da implementação.

## Priorização e leitura

Na primeira implementação, as prioridades Alta e Média seguem os requisitos funcionais do PRD. Quando não há prioridade explícita, ela é identificada como **proposta**, considerando valor, risco e necessidade. A sequência abaixo respeita os pré-requisitos; prioridade não é sinônimo de ordem. As prioridades da etapa futura são relativas àquela etapa e não a antecipam.

Os itens da interface devem usar conteúdo demonstrativo identificado como tal enquanto dados reais não forem definidos. Seus componentes devem buscar WCAG 2.2 AA, com HTML semântico, hierarquia de títulos, contraste suficiente, textos alternativos adequados, teclado e foco visível. Devem funcionar em celular, tablet e desktop sem rolagem horizontal indevida e nas versões atuais dos principais navegadores. Imagens devem ser dimensionadas e otimizadas; componentes e estilos devem permanecer organizados e evitar recursos desnecessários. Esses critérios transversais aplicam-se a cada item visual pertinente. **Origem:** PRD §§ 4, 6 e 11.

## Primeira implementação — interface visual

### PB-01 — Preparar execução local da interface

- **Origem:** PRD §§ 9–11, 13.
- **Objetivo:** permitir que a equipe execute localmente a interface proposta.
- **Critérios de aceitação:** o projeto inicia localmente e apresenta uma página inicial; as instruções informam os pré-requisitos e comandos de execução; a estrutura permite organizar componentes, estilos e dados locais.
- **Prioridade:** Alta, proposta por ser pré-requisito para os demais itens.
- **Dependências:** confirmação da tecnologia; React, Vite e CSS são sugestões do PRD.

### PB-02 — Apresentar vitrine demonstrativa

- **Origem:** RF03, RF07; PRD §§ 4, 6, 7 e 11.
- **Objetivo:** permitir ao visitante conhecer produtos de exemplo.
- **Critérios de aceitação:** uma seção identificável apresenta título, introdução e cartões com imagem, nome, descrição curta e preço quando aplicável; os produtos são carregados de dados locais centralizados e separados dos componentes, sem backend; imagens informativas têm texto alternativo apropriado e os exemplos não parecem ofertas reais.
- **Prioridade:** Alta para RF03; RF07 é Média no PRD.
- **Dependências:** PB-01; conteúdo e imagens demonstrativos adequados.

### PB-03 — Apresentar chamada inicial

- **Origem:** RF02, RF04; PRD §§ 5, 7 e 11.
- **Objetivo:** comunicar a proposta da loja e encaminhar o visitante à vitrine.
- **Critérios de aceitação:** a seção inicial apresenta título, texto de apoio e imagem ilustrativa adequada; a chamada conduz à vitrine por link interno operável por teclado, com foco visível; conteúdo provisório é identificado como demonstrativo.
- **Prioridade:** Alta, conforme RF02 e RF04.
- **Dependências:** PB-01 e PB-02. A vitrine é o destino provisório proposto; o objetivo comercial definitivo ainda será definido.

### PB-04 — Apresentar área institucional

- **Origem:** RF05; PRD §§ 4, 7 e 11.
- **Objetivo:** permitir que o visitante conheça a loja.
- **Critérios de aceitação:** a página apresenta uma seção institucional breve, identificável e acessível por âncora; informações provisórias são identificadas como demonstrativas e não afirmam diferenciais não confirmados.
- **Prioridade:** Média, conforme RF05.
- **Dependências:** PB-01; dados institucionais reais dependem de definição da loja.

### PB-05 — Apresentar chamada final

- **Origem:** RF04; PRD §§ 4, 5, 7 e 11.
- **Objetivo:** orientar o visitante ao próximo passo disponível.
- **Critérios de aceitação:** a página apresenta uma seção final identificável e alcançável por âncora; a chamada usa um destino interno existente ou apresenta informações demonstrativas; não há formulário, compra ou link externo apresentado como funcional sem comportamento e destino definidos.
- **Prioridade:** Alta, conforme RF04.
- **Dependências:** PB-01; se a chamada usar a vitrine como destino, PB-02. Canal de contato real e destino comercial definitivo pendentes.

### PB-06 — Navegar entre seções em diferentes telas

- **Origem:** RF01, RF04, RF06; PRD §§ 4–7 e 11.
- **Objetivo:** permitir que o visitante encontre as principais seções em qualquer dispositivo.
- **Critérios de aceitação:** o cabeçalho mostra marca demonstrativa e links para as seções existentes, incluindo vitrine e chamada final; cada link chega ao destino correto; a navegação é utilizável em telas pequenas e por teclado, com foco visível; se houver menu recolhível, seus controles e estado são acessíveis.
- **Prioridade:** Alta, conforme RF01, RF04 e RF06.
- **Dependências:** PB-02, PB-04 e PB-05 para os destinos correspondentes; nome e marca reais estão pendentes.

### PB-07 — Apresentar rodapé

- **Origem:** RF05; PRD §§ 4, 7 e 11.
- **Objetivo:** reunir informações finais e links úteis para o visitante.
- **Critérios de aceitação:** o rodapé apresenta marca e informações demonstrativas identificadas como tal; links internos disponíveis levam às seções corretas; não inventa informações reais de contato nem anuncia integrações inexistentes.
- **Prioridade:** Média, conforme RF05.
- **Dependências:** PB-01 e os itens correspondentes aos destinos que forem vinculados; informações reais da loja pendentes.

### PB-08 — Validar a interface integrada

- **Origem:** PRD §§ 6, 10 e 11.
- **Objetivo:** confirmar que a primeira versão é utilizável e coerente como página completa.
- **Critérios de aceitação:** em celular, tablet e desktop, as seções e ações são legíveis e utilizáveis sem cortes ou rolagem horizontal indevida; navegação e ações funcionam por teclado com foco visível; imagens relevantes têm alternativas adequadas; contraste, estrutura de títulos e navegação são verificados visando WCAG 2.2 AA; os principais navegadores modernos são verificados e problemas encontrados são corrigidos; ações não prometem funcionalidades inexistentes.
- **Prioridade:** Alta, proposta por validar os critérios de aceite da primeira versão.
- **Dependências:** PB-02 a PB-07.

### PB-09 — Registrar execução e pendências da entrega

- **Origem:** PRD §§ 10, 11 e 13.
- **Objetivo:** permitir executar a interface e compreender o que falta para evoluí-la.
- **Critérios de aceitação:** instruções locais revisadas permitem iniciar a versão entregue; decisões tomadas, conteúdo demonstrativo e pendências relevantes para a integração futura estão documentados.
- **Prioridade:** Média, proposta para apoiar a entrega e manutenção.
- **Dependências:** PB-01 a PB-08.

### PB-10 — Adequar metadados ao conteúdo final

- **Origem:** PRD § 6, SEO básico.
- **Objetivo:** apresentar título e descrição coerentes com a identidade definitiva da loja.
- **Critérios de aceitação:** título e descrição da página refletem o conteúdo final aprovado; a estrutura semântica corresponde ao conteúdo apresentado.
- **Prioridade:** Média, proposta por apoiar a apresentação da loja.
- **Dependências:** PB-08; **bloqueado** até definição da identidade e do conteúdo final.

## Etapas futuras — API, integração e administração

Os itens abaixo dependem de planejamento e autorização próprios. O contrato da seção 14 é inicial; prefixo, tecnologia e infraestrutura devem ser confirmados. As prioridades são propostas para a etapa futura.

### PB-11 — Confirmar contrato e infraestrutura

- **Origem:** PRD §§ 13–14, etapas futuras.
- **Objetivo:** obter uma base decidida para implementar a API e sua operação.
- **Critérios de aceitação:** contrato de API, tecnologia, armazenamento, hospedagem e configuração entre origens são confirmados ou suas pendências são registradas; os itens bloqueados pelas decisões ficam identificados.
- **Prioridade:** Alta, proposta por desbloquear as etapas seguintes.
- **Dependências:** conclusão da interface visual; decisões do responsável pelo produto e infraestrutura.

### PB-12 — Criar armazenamento reproduzível de produtos

- **Origem:** PRD § 14, modelo de dados, segurança e critérios de aceite da API.
- **Objetivo:** permitir armazenamento consistente e persistente de produtos.
- **Critérios de aceitação:** migrações versionadas criam o banco reproduzivelmente com os campos e restrições confirmados no modelo; o caminho do banco é configurável, protegido e fora de diretórios públicos; dados persistem após reinício; testes utilizam banco isolado; banco e segredos não entram no controle de versão.
- **Prioridade:** Alta, proposta por ser pré-requisito da API.
- **Dependências:** PB-11.

### PB-13 — Listar produtos públicos ativos

- **Origem:** PRD § 14, contrato inicial `GET /api/v1/products`.
- **Objetivo:** disponibilizar ao visitante uma lista paginada de produtos publicados.
- **Critérios de aceitação:** a listagem retorna apenas produtos ativos, em ordem crescente de ID, com campos públicos e envelope de paginação previstos no contrato confirmado; `page` e `limit` seguem os padrões e limites confirmados; entradas inválidas recebem erro apropriado; testes cobrem sucesso, paginação e exclusão de inativos.
- **Prioridade:** Alta, proposta por viabilizar a vitrine integrada.
- **Dependências:** PB-11 e PB-12.

### PB-14 — Consultar produto público individual

- **Origem:** PRD § 14, contrato inicial `GET /api/v1/products/:id`.
- **Objetivo:** disponibilizar os dados públicos de um produto ativo.
- **Critérios de aceitação:** produto ativo existente retorna os campos e envelope confirmados; produto inativo ou inexistente retorna 404; testes cobrem os casos de sucesso e ausência.
- **Prioridade:** Média, proposta por complementar a leitura pública.
- **Dependências:** PB-11 e PB-12.

### PB-15 — Proteger acesso administrativo

- **Origem:** PRD § 14, segurança e operação.
- **Objetivo:** restringir operações administrativas a usuários autorizados.
- **Critérios de aceitação:** autenticação e autorização são verificadas no servidor; ausência de autenticação válida retorna 401 e falta de permissão retorna 403; credenciais não são armazenadas em texto puro; HTTPS e proteções do mecanismo de sessão acordado são exigidos antes da disponibilização administrativa; testes cobrem acesso permitido e negado.
- **Prioridade:** Alta, proposta por ser pré-requisito de rotas administrativas seguras.
- **Dependências:** PB-11; **bloqueado** até definição de usuários, mecanismo de autenticação, sessão e respectivas proteções.

### PB-16 — Consultar catálogo administrativo

- **Origem:** PRD § 14, rotas administrativas de leitura.
- **Objetivo:** permitir ao administrador consultar produtos ativos e inativos.
- **Critérios de aceitação:** listagem protegida inclui ativos e inativos e segue paginação e envelope confirmados; consulta individual retorna o produto existente ou 404; acesso sem autorização é negado; testes cobrem leitura e acesso negado.
- **Prioridade:** Alta, proposta por viabilizar a gestão do catálogo.
- **Dependências:** PB-12 e PB-15.

### PB-17 — Cadastrar produto

- **Origem:** PRD § 14, `POST /api/v1/admin/products` e modelo de dados.
- **Objetivo:** permitir ao administrador criar um produto persistente.
- **Critérios de aceitação:** requisição autorizada válida cria produto e retorna 201 com o registro; nome é obrigatório e não vazio; apenas campos permitidos são aceitos e demais regras confirmadas do modelo são validadas na API e no banco; dados inválidos recebem 400; testes cobrem sucesso, validação e acesso negado.
- **Prioridade:** Alta, proposta por permitir incluir produtos no catálogo.
- **Dependências:** PB-12 e PB-15; limites de tamanho de campos ainda devem ser definidos.

### PB-18 — Atualizar ou ocultar produto

- **Origem:** PRD § 14, `PATCH /api/v1/admin/products/:id`.
- **Objetivo:** permitir ao administrador corrigir dados ou alterar a publicação de um produto.
- **Critérios de aceitação:** atualização autorizada de ao menos um campo permitido retorna registro atualizado e persiste; dados inválidos recebem 400 e produto ausente recebe 404; ao definir `is_active` como falso, o produto deixa de aparecer nas leituras públicas; testes cobrem sucesso, validação, ausência e acesso negado.
- **Prioridade:** Alta, proposta por permitir manutenção e retirada de publicação.
- **Dependências:** PB-13, PB-14, PB-15 e PB-17.

### PB-19 — Excluir produto permanentemente

- **Origem:** PRD § 14, `DELETE /api/v1/admin/products/:id`.
- **Objetivo:** permitir ao administrador remover definitivamente um produto.
- **Critérios de aceitação:** exclusão autorizada de produto existente retorna 204 sem corpo e remove o registro; produto ausente retorna 404; testes cobrem sucesso, ausência e acesso negado; ocultação continua disponível pelo PB-18.
- **Prioridade:** Média, proposta porque ocultar já atende à retirada de publicação.
- **Dependências:** PB-15 e PB-17.

### PB-20 — Integrar vitrine à API

- **Origem:** PRD § 14, segurança e operação e etapas futuras.
- **Objetivo:** permitir que visitantes vejam produtos publicados reais na landing page.
- **Critérios de aceitação:** a vitrine consome a listagem pública e apresenta dados retornados; há estados reconhecíveis de carregamento, lista vazia e falha; dados demonstrativos não são apresentados como reais; a interface mantém os requisitos de acessibilidade e responsividade aplicáveis.
- **Prioridade:** Alta, proposta por conectar a vitrine ao catálogo real.
- **Dependências:** PB-02 e PB-13; estratégia de origem, hospedagem e configuração confirmada em PB-11.

### PB-21 — Construir painel administrativo

- **Origem:** PRD §§ 1, 13 e 14.
- **Objetivo:** permitir que o responsável pela loja gerencie produtos por uma interface administrativa.
- **Critérios de aceitação:** **pendentes** de definição dos fluxos, permissões e requisitos detalhados do painel; o trabalho deverá ser decomposto em itens menores antes da implementação.
- **Prioridade:** Média, proposta para etapa própria após a API protegida.
- **Dependências:** PB-15 a PB-19; **bloqueado** até definição dos requisitos do painel.

### PB-22 — Validar operação, backup e restauração

- **Origem:** PRD §§ 13–14, segurança, operação e critérios de aceite da API.
- **Objetivo:** permitir operação e recuperação confiáveis da solução integrada.
- **Critérios de aceitação:** configuração de ambiente e execução local da API são documentadas; implantação usa armazenamento persistente restrito e HTTPS; limites de requisição, consultas parametrizadas e CORS quando aplicável são verificados; rotina de backup consistente é definida e uma restauração é testada; testes da API com banco isolado cobrem sucesso, validação, acesso negado e recurso inexistente.
- **Prioridade:** Alta, proposta antes da disponibilização da solução.
- **Dependências:** PB-11 a PB-20; definição de hospedagem, domínio e frequência de backup.

## Decisões pendentes e exclusões

- Nome, segmento, público, identidade visual, catálogo, preços e imagens autorizadas ainda não foram definidos. Conteúdo e imagens demonstrativos permitem avançar sem apresentar ofertas reais.
- O destino comercial da chamada e os dados reais de contato dependem de definição. A âncora da vitrine é apenas uma opção provisória.
- Tecnologia da interface, contrato e infraestrutura da API, autenticação, detalhes do painel, hospedagem e operação precisam de confirmação. O PRD propõe tecnologias, mas sua escolha ainda não está fechada.
- Carrinho, pagamento, checkout, estoque, pedidos, upload de imagens e integrações reais de contato, anúncios ou métricas não integram a primeira implementação; não foram planejados como entregas autorizadas. Metas e instrumentos de medição dependem de definição posterior.
- A prioridade Alta do RF04 aparece em PB-03, PB-05 e PB-06; o RF05 de prioridade Média aparece em PB-04 e PB-07. PB-08 confirma os requisitos transversais aplicados aos itens visuais.
