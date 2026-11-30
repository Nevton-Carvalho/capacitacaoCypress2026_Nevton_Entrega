class LivrosPage {
    elementos = {
        abrirCadastro: '[data-cy="nav-book-form"]',
        abrirCatalogo: '[data-cy="nav-books"]',
        titulo: '[data-cy="book-title"]',
        autor: '[data-cy="book-author"]',
        isbn: '[data-cy="book-isbn"]',
        categoria: '[data-cy="book-category"]',
        ano: '[data-cy="book-year"]',
        quantidade: '[data-cy="book-quantity"]',
        salvar: '[data-cy="book-save"]',
        mensagem: '[data-cy="book-message"]',
        erroTitulo: '[data-cy="book-title-error"]',
        busca: '[data-cy="book-search"]',
        linhas: '[data-cy="book-row"]',
    }

    abrirFormulario() {
        cy.get(this.elementos.abrirCadastro).click()
        cy.get(this.elementos.titulo).should('be.visible')
    }

    preencherFormulario(livro) {
        cy.get(this.elementos.titulo).clear()
        if (livro.titulo) cy.get(this.elementos.titulo).type(livro.titulo)
        cy.get(this.elementos.autor).clear().type(livro.autor)
        cy.get(this.elementos.isbn).clear().type(livro.ISBN)
        cy.get(this.elementos.categoria).select(livro.categoria)
        cy.get(this.elementos.ano).clear().type(String(livro.ano))
        cy.get(this.elementos.quantidade).clear().type(String(livro.quantidade))
    }

    salvarLivro() {
        cy.get(this.elementos.salvar).click()
    }

    validarCadastroComSucesso() {
        cy.get(this.elementos.mensagem)
            .should('be.visible')
            .and('have.text', 'Livro cadastrado com sucesso!')
    }

    validarTituloObrigatorio() {
        cy.get(this.elementos.erroTitulo)
            .should('be.visible')
            .and('have.text', 'Informe o título.')
    }

    buscarLivro(titulo) {
        cy.get(this.elementos.abrirCatalogo).click()
        cy.get(this.elementos.busca).clear().type(titulo)
    }

    validarLivroNoCatalogo(livro) {
        cy.get(this.elementos.linhas)
            .should('have.length', 1)
            .first()
            .should('contain.text', livro.titulo)
            .and('contain.text', livro.autor)
    }
}

export default LivrosPage
