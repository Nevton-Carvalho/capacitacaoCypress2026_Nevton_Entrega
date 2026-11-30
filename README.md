# Automação E2E — Biblioteca QA

Projeto de testes E2E com Cypress e JavaScript para os fluxos de autenticação,
cadastro de livros e empréstimos da aplicação didática Biblioteca QA.

## Pré-requisitos

- Node.js e npm instalados
- Visual Studio Code com a extensão Live Server (ou outro servidor estático)

## Instalação

Na raiz do projeto, instale as dependências:

```bash
npm install
```

## Configuração

O Cypress está configurado em `cypress.config.js`. O `baseUrl` padrão é
`http://127.0.0.1:5500`, e a configuração seleciona os testes em
`cypress/e2e/fluxos/**/*.cy.js`.

Inicie o Live Server na raiz do projeto e confirme que a aplicação abre em
`http://127.0.0.1:5500/index.html`. Se usar outra porta ou endereço, atualize
`baseUrl` em `cypress.config.js`.

## Execução

Com a aplicação disponível no `baseUrl`, execute todos os testes em modo
headless:

```bash
npm test
```

Para abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

As suítes ficam em `cypress/e2e/fluxos/`, organizadas na ordem Login, Livros e
Emprestimos; cada fluxo tem arquivos separados para cenários positivos e
negativos. Cada teste reinicia o armazenamento local da aplicação; fixtures
ficam em `cypress/fixtures/` e os Page Objects em `cypress/support/pages/`.
