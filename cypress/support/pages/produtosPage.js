class ProdutosPage {
    elementos = {
        abrirCadastro: '[data-cy="nav-new-product"]',
        nome: '[data-cy="product-name"]',
        sku: '[data-cy="product-sku"]',
        categoria: '[data-cy="product-category"]',
        fornecedor: '[data-cy="product-supplier"]',
        quantidade: '[data-cy="product-quantity"]',
        minimo: '[data-cy="product-minimum"]',
        preco: '[data-cy="product-price"]',
        localizacao: '[data-cy="product-location"]',
        salvar: '[data-cy="product-save"]',
        feedback: '[data-cy="product-feedback"]',
        linhas: '[data-cy="product-row"]',
    }

    abrirFormulario() {
        cy.get(this.elementos.abrirCadastro).click()
        cy.get(this.elementos.nome).should('be.visible')
    }

    preencherFormulario(produto) {
        cy.get(this.elementos.nome).clear().type(produto.nome)
        cy.get(this.elementos.sku).clear().type(produto.sku)
        cy.get(this.elementos.categoria).select(produto.categoria)
        cy.get(this.elementos.fornecedor).clear().type(produto.fornecedor)
        cy.get(this.elementos.quantidade).clear().type(produto.quantidade)
        cy.get(this.elementos.minimo).clear().type(produto.minimo)
        cy.get(this.elementos.preco).clear().type(produto.preco)
        cy.get(this.elementos.localizacao).clear().type(produto.localizacao)
    }

    salvarProduto() {
        cy.get(this.elementos.salvar).click()
    }

    validarProdutoNoEstoque(produto) {
        cy.contains(this.elementos.linhas, produto.sku)
            .should('contain.text', produto.nome)
            //.and('contain.text', produto.categoria)
            //.and('contain.text', produto.quantidade)
    }

    validarSkuDuplicado() {
        cy.get(this.elementos.feedback)
            .should('be.visible')
            .and('have.text', 'Já existe um produto cadastrado com este SKU.')
    }
}

export default ProdutosPage
