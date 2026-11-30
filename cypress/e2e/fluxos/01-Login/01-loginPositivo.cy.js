import LoginPage from '../../../support/pages/loginPage'

describe('Autenticação', () => {
    const loginPage = new LoginPage()

    beforeEach(() => {
        cy.visitCleanApp()
    })

    it('permite entrar com credenciais válidas', () => {
        cy.fixture('usuarios').then(({ valido }) => {
            loginPage.realizarLogin(valido.email, valido.senha)
        })

        loginPage.validarUsuarioLogado('QA Demonstração')
        cy.get('[data-cy="nav-dashboard"]').should('be.visible')
    })

})
