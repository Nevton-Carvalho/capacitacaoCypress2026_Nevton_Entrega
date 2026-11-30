import LoginPage from '../../../support/pages/loginPage'
import EmprestimosPage from '../../../support/pages/emprestimosPage'

describe('Empréstimos', () => {
    const loginPage = new LoginPage()
    const emprestimosPage = new EmprestimosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
        emprestimosPage.abrirFormulario()
    })

    it('registra um empréstimo e atualiza o acervo disponível', () => {
        cy.fixture('livros').then(({ disponivelParaEmprestimo }) => {
            emprestimosPage.selecionarLivroPorTitulo(disponivelParaEmprestimo.titulo)
            emprestimosPage.confirmarAcordo()
            emprestimosPage.confirmarEmprestimo()
            emprestimosPage.validarEmprestimoComSucesso(disponivelParaEmprestimo.titulo)
            
        })

        cy.get('[data-cy="loans-history-heading"]')
                .should('be.visible')
                .and('have.text', 'Histórico de empréstimos')
        cy.get('[data-cy="loan-row"]')
                .should('contain.text', 'A biblioteca da meia-noite')

    })

})
