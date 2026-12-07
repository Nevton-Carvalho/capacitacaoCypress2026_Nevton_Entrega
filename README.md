# Testes E2E — StockFlow

Projeto de automação de testes com Cypress para validar as principais
funcionalidades da aplicação StockFlow: autenticação, cadastro de produtos e
consulta e ajuste de estoque.

## Pré-requisitos

- Node.js e npm
- Visual Studio Code com a extensão Live Server, ou outro servidor HTTP estático

## Instalação

Na raiz do projeto, instale as dependências:

```bash
npm install
```

## Iniciar a aplicação

Abra a pasta do projeto no VS Code e inicie o Live Server na raiz. A aplicação
deve estar disponível em:

```text
http://127.0.0.1:5500/stockflow_controle_estoque.html
```

O Cypress usa `http://127.0.0.1:5500` como `baseUrl`, definido em
`cypress.config.js`. Se o servidor usar outro endereço ou porta, atualize esse
valor no arquivo de configuração.

## Acesso de demonstração

- **E-mail:** `admin@stockflow.com`
- **Senha:** `123456`

## Cenários automatizados

As suítes ficam em `cypress/e2e/fluxos/` e cobrem:

- **Login:** acesso com credenciais válidas e rejeição de credenciais inválidas.
- **Produtos:** cadastro de produto e rejeição de SKU duplicado.
- **Estoque:** ajuste de quantidade válido e rejeição de quantidade negativa.

Os testes limpam o `localStorage` antes de abrir a aplicação, para iniciar cada
cenário com os dados de demonstração. Os dados de teste ficam em
`cypress/fixtures/`, e os Page Objects em `cypress/support/pages/`.

## Executar os testes

Com a aplicação rodando no `baseUrl`, execute a suíte completa em modo headless:

```bash
npm test
```

Para abrir o Cypress em modo interativo:

```bash
npm run cy:open
```
