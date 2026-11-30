class EmprestimosPage {
    elementos = {
        abrirEmprestimos: '[data-cy="nav-loans"]',
        livro: '[data-cy="loan-book"]',
        acordo: '[data-cy="loan-agreement"]',
        confirmar: '[data-cy="loan-submit"]',
        mensagem: '[data-cy="loan-message"]',
        erroLivro: '[data-cy="loan-book-error"]',
        erroAcordo: '[data-cy="loan-agreement-error"]',
        linhas: '[data-cy="loan-row"]',
        vazio: '[data-cy="loans-empty"]',
    }

    abrirFormulario() {
        cy.get(this.elementos.abrirEmprestimos).click()
    }

    selecionarLivroPorTitulo(titulo) {
        cy.get(this.elementos.livro).find('option').then(($opcoes) => {
            const opcao = [...$opcoes].find((item) => item.textContent.includes(titulo))
            expect(opcao, `opção disponível para "${titulo}"`).to.exist
            cy.get(this.elementos.livro).select(opcao.value)
        })
    }

    confirmarAcordo() {
        cy.get(this.elementos.acordo).check()
    }

    confirmarEmprestimo() {
        cy.get(this.elementos.confirmar).click()
    }

    validarEmprestimoComSucesso(titulo) {
        cy.get(this.elementos.mensagem)
            .should('be.visible')
            .and('contain.text', 'Empréstimo realizado! Devolução prevista:')      
    }

    validarCamposObrigatorios() {
        cy.get(this.elementos.erroLivro)
            .should('be.visible')
            .and('have.text', 'Selecione um livro disponível.')
        cy.get(this.elementos.erroAcordo)
            .should('be.visible')
            .and('have.text', 'Confirme a responsabilidade.')
        cy.get(this.elementos.vazio)
            .should('be.visible')
            .and('have.text', 'Nenhum empréstimo registrado.')
    }
}

export default EmprestimosPage
