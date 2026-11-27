# PRD — Landing page de produtos para loja

**Status:** proposta inicial  
**Etapa atual:** definição do produto, antes da implementação  
**Escopo desta etapa:** planejamento da solução completa e implementação futura apenas da interface visual da landing page

## 1. Visão do produto

Criar uma aplicação web comercial na qual uma loja apresente seus produtos aos clientes. O produto completo deverá contar, futuramente, com um painel administrativo para cadastrar e gerenciar produtos. Neste momento, o trabalho está limitado ao planejamento e à futura implementação visual da landing page.

## 2. Problema e objetivo

Clientes precisam conhecer os produtos de uma loja de forma rápida e clara, em diferentes dispositivos. A landing page deverá apresentar a proposta da loja, destacar produtos e orientar o visitante para um próximo passo comercial.

O objetivo da primeira versão é disponibilizar uma interface atraente, responsiva e acessível, com informações de produtos demonstrativas e organização que permita uma integração posterior.

## 3. Público e necessidades

- **Visitante:** descobrir o que a loja oferece, visualizar informações essenciais dos produtos e encontrar um canal de contato ou outro próximo passo.
- **Responsável pela loja:** apresentar produtos e informações institucionais. A gestão pelo painel será atendida em uma etapa posterior.

O segmento da loja, a identidade visual, o público específico, o catálogo real e o canal de conversão ainda precisam ser definidos. Até lá, textos e imagens serão demonstrativos, sem representar ofertas reais.

## 4. Escopo

### Incluído na primeira implementação

- Uma página de apresentação da loja com navegação entre suas seções.
- Destaque inicial com proposta de valor e chamada para ação.
- Vitrine de produtos alimentada por dados locais de exemplo.
- Área institucional breve e seção de contato ou chamada final.
- Rodapé com informações demonstrativas.
- Layout adaptado a celulares, tablets e computadores.
- Estados visuais básicos de interação e cuidados de acessibilidade.

### Fora do escopo desta etapa

- Implementação do painel administrativo, login e controle de acesso.
- Cadastro, edição, exclusão ou persistência de produtos.
- Backend, banco de dados e integração com APIs.
- Carrinho, pagamento, checkout, controle de estoque e processamento de pedidos.
- Integrações reais de contato, anúncios ou métricas, salvo definição posterior.

## 5. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF01 | Exibir nome ou marca demonstrativa e navegação para as principais seções. | Alta |
| RF02 | Apresentar título, texto de apoio e chamada para ação na seção inicial. | Alta |
| RF03 | Exibir produtos demonstrativos em cartões com imagem, nome, descrição curta e preço quando aplicável. | Alta |
| RF04 | Permitir chegar à vitrine e à área de contato por links internos. | Alta |
| RF05 | Apresentar informações institucionais e um rodapé com conteúdo demonstrativo. | Média |
| RF06 | Exibir navegação utilizável em telas pequenas, incluindo menu acessível se necessário. | Alta |
| RF07 | Manter os dados demonstrativos separados dos componentes visuais para facilitar a futura integração. | Média |

Nesta fase, a chamada principal poderá levar à vitrine ou à seção de contato por âncora. Um botão de compra, formulário de envio ou link externo só deverá ser apresentado como funcional quando seu destino ou comportamento real estiver definido.

## 6. Requisitos não funcionais

- **Responsividade:** conteúdo legível e utilizável sem rolagem horizontal nas larguras comuns de celular, tablet e desktop.
- **Acessibilidade:** HTML semântico, hierarquia de títulos, textos alternativos adequados, contraste suficiente, navegação por teclado e foco visível. Buscar conformidade com WCAG 2.2 nível AA nos componentes implementados.
- **Desempenho:** imagens dimensionadas e otimizadas; evitar dependências e recursos desnecessários.
- **Compatibilidade:** funcionamento nas versões atuais dos principais navegadores modernos.
- **Manutenção:** componentes reutilizáveis, dados demonstrativos centralizados e estilos organizados.
- **SEO básico:** título, descrição e estrutura semântica adequados ao conteúdo final quando a identidade da loja estiver definida.

## 7. Estrutura proposta da página

1. **Cabeçalho:** marca, links de navegação e eventual chamada para ação.
2. **Seção principal (hero):** mensagem central, descrição, imagem ilustrativa e botão para a vitrine ou contato.
3. **Vitrine:** título, texto introdutório e grade de cartões de produtos.
4. **Sobre a loja:** breve apresentação e diferenciais que possam ser confirmados pela loja.
5. **Contato ou chamada final:** convite para o próximo passo com destino definido.
6. **Rodapé:** marca, links úteis e informações de contato disponíveis.

Essa ordem é uma proposta inicial e pode ser ajustada ao segmento e à estratégia comercial da loja.

## 8. Componentes necessários

| Componente | Responsabilidade |
| --- | --- |
| `Header` | Apresentar a marca e a navegação, inclusive a versão para telas pequenas. |
| `Hero` | Comunicar a proposta principal e oferecer uma chamada para ação. |
| `ProductSection` | Organizar título e grade da vitrine. |
| `ProductCard` | Exibir os dados de um produto de maneira consistente. |
| `AboutSection` | Apresentar a loja e seus diferenciais. |
| `ContactSection` | Orientar o visitante para o próximo passo disponível. |
| `Footer` | Reunir informações e links finais. |
| `Button` | Padronizar visual e estados de botões e links de ação. |

Componentes adicionais só serão criados quando houver reutilização ou quando ajudarem a manter a página clara e organizada.

## 9. Estrutura de arquivos sugerida

Recomenda-se React com Vite e CSS para uma interface componentizada. A estrutura abaixo detalha o cliente; a organização proposta para a API Node.js e o SQLite está na seção 14. A primeira implementação continua limitada à interface visual.

```text
projeto/
├── public/
│   └── images/                 # Imagens públicas da loja e dos produtos
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductSection.jsx
│   │   ├── ProductCard.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   └── Button.jsx
│   ├── data/
│   │   └── products.js         # Catálogo demonstrativo local
│   ├── styles/
│   │   ├── global.css
│   │   └── components.css
│   ├── App.jsx                 # Composição da página
│   └── main.jsx                # Entrada da aplicação
├── index.html
├── package.json
├── README.md
└── PRD.md
```

Os dados locais poderão conter identificador, nome, descrição, preço, imagem e texto alternativo. O formato definitivo dependerá das necessidades do catálogo e da futura integração.

## 10. Planejamento de execução

1. **Alinhamento:** definir segmento, público, identidade visual, produtos de exemplo e objetivo da chamada para ação.
2. **Direção visual:** organizar a hierarquia da página e definir cores, tipografia, espaçamentos e referências de imagens.
3. **Preparação:** confirmar a tecnologia e criar a estrutura inicial do projeto.
4. **Construção da interface:** implementar seções e componentes, utilizando dados locais demonstrativos.
5. **Responsividade e acessibilidade:** ajustar o layout e verificar navegação por teclado, foco, contraste e conteúdo alternativo.
6. **Validação:** revisar conteúdo e interações em diferentes tamanhos de tela e navegadores, corrigindo problemas encontrados.
7. **Entrega:** documentar como executar o projeto e registrar decisões e pontos pendentes para a etapa futura.

## 11. Critérios de aceite

- A página apresenta todas as seções definidas para a primeira versão e usa conteúdo demonstrativo identificado como tal até sua substituição.
- A vitrine renderiza produtos a partir de um arquivo local, sem depender de backend.
- Links internos levam às seções correspondentes; elementos de ação não sugerem funcionalidades inexistentes.
- O layout é utilizável em celular, tablet e desktop, sem cortes ou rolagem horizontal indevida.
- A navegação principal e as ações são operáveis por teclado, com foco visível; imagens relevantes têm texto alternativo apropriado.
- Não há painel administrativo nem operações de cadastro ou compra implementadas nesta etapa.
- O projeto possui instruções suficientes para execução local.

## 12. Indicadores de sucesso futuros

Após a definição do canal de conversão e de uma solução de medição, a loja poderá acompanhar visitas, cliques na chamada para ação e taxa de conversão para contato ou outro objetivo. Metas numéricas e instrumentos de coleta deverão ser definidos com base em dados reais; não fazem parte da implementação visual inicial.

## 13. Dependências e decisões pendentes

- Nome, segmento, público e identidade visual da loja.
- Lista de produtos, preços, descrições e imagens autorizadas para uso.
- Destino da chamada para ação e informações reais de contato.
- Confirmação da tecnologia proposta e eventual necessidade de hospedagem.
- Requisitos detalhados do painel administrativo, a serem definidos em etapa própria.
- Estratégia de hospedagem, domínio, armazenamento de imagens e frequência de backup.

## 14. Arquitetura cliente-servidor planejada

O navegador executará a landing page e, futuramente, o painel administrativo. Ambos se comunicarão por HTTP com uma API Node.js, que centralizará validação, regras de negócio, autorização e acesso ao banco SQLite. O navegador não acessará o arquivo do banco diretamente.

```text
Navegador: landing page / futuro painel
                  │ HTTPS + JSON
                  ▼
           API Node.js
                  │ acesso local
                  ▼
          Banco SQLite (.db)
```

Sugestão técnica: Node.js com Express, API REST em JSON e uma biblioteca de acesso a SQLite com consultas parametrizadas e suporte a migrações. A biblioteca e as versões serão escolhidas na implementação. Em desenvolvimento, cliente e API podem usar portas distintas; em produção, preferencialmente usar a mesma origem ou configurar CORS com origens permitidas explícitas.

### Organização sugerida do repositório completo

```text
projeto/
├── client/                    # Front-end descrito na seção 9
├── server/
│   ├── src/
│   │   ├── app.js             # Configuração da aplicação HTTP
│   │   ├── server.js          # Inicialização do servidor
│   │   ├── routes/            # Rotas públicas e administrativas
│   │   ├── controllers/       # Requisições e respostas HTTP
│   │   ├── services/          # Regras de negócio
│   │   ├── repositories/      # Consultas ao banco
│   │   ├── middleware/        # Autenticação, autorização e erros
│   │   ├── validators/        # Validação de entrada
│   │   └── db/                # Conexão e migrações versionadas
│   ├── tests/                 # Testes da API e do banco
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── .gitignore
├── README.md
└── PRD.md
```

O arquivo SQLite e segredos ficarão fora do controle de versão. A localização do banco será configurável; em produção, deverá estar em armazenamento persistente, fora de diretórios públicos e com acesso restrito. O layout do cliente mostrado na seção 9 corresponde ao conteúdo de `client/`.

### Modelo inicial de dados

Tabela `products`:

| Campo | Tipo SQLite | Regra |
| --- | --- | --- |
| `id` | INTEGER | Chave primária gerada pelo banco. |
| `name` | TEXT | Obrigatório; nome não vazio. |
| `description` | TEXT | Descrição curta; pode ser vazia. |
| `price_cents` | INTEGER | Valor não negativo em centavos; nulo quando o preço não for informado. Moeda inicial: BRL. |
| `image_url` | TEXT | URL ou caminho da imagem; opcional. Upload de imagens está fora desta proposta inicial. |
| `image_alt` | TEXT | Texto alternativo apropriado quando houver imagem informativa. |
| `is_active` | INTEGER | `1` para produto publicado e `0` para oculto; padrão `1`. |
| `created_at` | TEXT | Data e hora de criação em UTC, formato ISO 8601. |
| `updated_at` | TEXT | Data e hora da última alteração em UTC, formato ISO 8601. |

Aplicar restrições no banco e validação na API, incluindo tamanho dos campos, valores monetários inteiros e `is_active` limitado a `0` ou `1`. Na API JSON, expor `is_active` como booleano. Uma tabela de usuários e os detalhes do mecanismo de autenticação serão definidos antes da implementação administrativa; credenciais nunca serão armazenadas em texto puro.

### Contrato inicial da API

Prefixo proposto: `/api/v1`. A resposta de produto usa os nomes do modelo acima, com `is_active` booleano. Datas são strings UTC; preços são inteiros em centavos ou `null`. Os campos públicos são `id`, `name`, `description`, `price_cents`, `image_url` e `image_alt`.

| Método e rota | Acesso | Comportamento |
| --- | --- | --- |
| `GET /api/v1/products` | Público | Lista somente produtos ativos, em ordem de `id` crescente. Aceita `page` (padrão 1) e `limit` (padrão 20, máximo 100). |
| `GET /api/v1/products/:id` | Público | Retorna um produto ativo; produto inexistente ou inativo retorna 404. |
| `GET /api/v1/admin/products` | Administrador | Lista produtos ativos e inativos, com a mesma paginação. |
| `GET /api/v1/admin/products/:id` | Administrador | Retorna um produto, inclusive inativo; 404 se inexistente. |
| `POST /api/v1/admin/products` | Administrador | Cria produto validado e retorna 201 com o registro. |
| `PATCH /api/v1/admin/products/:id` | Administrador | Atualiza campos fornecidos e retorna o registro atualizado; 404 se inexistente. |
| `DELETE /api/v1/admin/products/:id` | Administrador | Exclui permanentemente o produto existente e retorna 204 sem corpo; 404 se inexistente. Para apenas ocultar, usar `PATCH` com `is_active: false`. |

Listagens retornam `{ "data": [...], "pagination": { "page": 1, "limit": 20, "total": 0 } }`; leitura individual, criação e atualização retornam `{ "data": { ... } }`. Erros retornam `{ "error": { "code": "VALIDATION_ERROR", "message": "Dados inválidos", "details": [] } }`. Códigos previstos: 400 para entrada inválida, 401 para ausência de autenticação válida, 403 para falta de permissão, 404 para recurso ausente e 500 para erro interno, sem expor detalhes sensíveis. Payloads administrativos aceitam apenas `name`, `description`, `price_cents`, `image_url`, `image_alt` e `is_active`; `POST` exige `name`, e `PATCH` exige ao menos um campo permitido.

### Segurança e operação

- Antes de disponibilizar rotas administrativas, implementar autenticação e autorização no servidor, proteção de credenciais e HTTPS. O mecanismo de sessão e suas proteções específicas serão definidos junto ao painel.
- Validar entradas, parametrizar consultas, limitar tamanho das requisições e restringir CORS quando houver origens diferentes. Não confiar em validações realizadas somente no navegador.
- Usar migrações versionadas e executar testes com um banco isolado. Planejar backups regulares consistentes do SQLite e testar sua restauração.
- SQLite é adequado para uma implantação inicial de baixa complexidade; avaliar concorrência de escrita, crescimento e requisitos de disponibilidade antes de ampliar a operação ou usar múltiplas instâncias.
- A landing page integrada deverá tratar carregamento, lista vazia e falha da API, sem apresentar produtos demonstrativos como se fossem dados reais.

### Etapas futuras e critérios de aceite da API

Após a interface visual: (1) confirmar contrato e infraestrutura; (2) configurar API, banco e migrações; (3) implementar leitura pública e testes; (4) implementar autenticação e CRUD administrativo protegido; (5) integrar a landing page e, em etapa própria, construir o painel; (6) validar implantação, backups e restauração.

A etapa da API estará concluída quando migrações criarem o banco reproduzivelmente; os endpoints obedecerem ao contrato e às validações; produtos inativos não aparecerem nas rotas públicas; operações administrativas exigirem autorização; dados persistirem após reinício; e testes cobrirem sucesso, validação, acesso negado, recurso inexistente e integração com SQLite isolado. A execução local e a configuração de ambiente deverão estar documentadas. Nenhuma dessas funcionalidades é implementada por este PRD.
