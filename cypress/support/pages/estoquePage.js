class EstoquePage {
    elementos = {
        abrirEstoque: '[data-cy="nav-inventory"]',
        linhas: '[data-cy="product-row"]',
        ajustarQuantidade: '[data-cy="adjust-stock"]',
        quantidade: '.stock-number',
    }

    abrirConsulta() {
        cy.get(this.elementos.abrirEstoque).click()
    }

    ajustarQuantidade(sku) {
        cy.contains(this.elementos.linhas, sku)
            .find(this.elementos.ajustarQuantidade)
            .click()
    }

    validarQuantidade(sku, quantidade) {
        cy.contains(this.elementos.linhas, sku)
            .find(this.elementos.quantidade)
            .should('have.text', quantidade)
    }
}

export default EstoquePage
