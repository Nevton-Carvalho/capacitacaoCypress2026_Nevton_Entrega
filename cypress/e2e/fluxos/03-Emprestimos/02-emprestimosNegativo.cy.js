import LoginPage from '../../../support/pages/loginPage'
import EmprestimosPage from '../../../support/pages/emprestimosPage'

describe('Empréstimos negativos', () => {
    const loginPage = new LoginPage()
    const emprestimosPage = new EmprestimosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
        emprestimosPage.abrirFormulario()
    })

    it('impede o empréstimo sem selecionar livro e aceitar a responsabilidade', () => {
        emprestimosPage.confirmarEmprestimo()
        emprestimosPage.validarCamposObrigatorios()
    })
})
