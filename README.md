# Automação E2E — Biblioteca QA

Projeto de testes E2E com Cypress e JavaScript para os fluxos de autenticação,
cadastro de livros e empréstimos da aplicação didática Biblioteca QA.

## Pré-requisitos

- Node.js e dependências instaladas com `npm install`
- Aplicação servida em `http://127.0.0.1:5500` (por exemplo, usando a extensão
  Live Server do VS Code na raiz do projeto)

## Executar

Com a aplicação disponível no BaseURL, execute:

```bash
npm test
```

Para abrir o Cypress interativamente:

```bash
npm run cy:open
```

As suítes ficam em `cypress/e2e/fluxos/`, organizadas na ordem Login, Livros e
Emprestimos; cada fluxo tem arquivos separados para cenários positivos e
negativos. Cada teste reinicia o armazenamento local da aplicação; fixtures
ficam em `cypress/fixtures/` e os Page Objects em `cypress/support/pages/`.
