import LoginPage from '../../../support/pages/loginPage'

describe('Autenticação negativa', () => {
    const loginPage = new LoginPage()

    beforeEach(() => {
        cy.visitCleanApp()
    })

    it('recusa credenciais inválidas e informa o motivo', () => {
        cy.fixture('usuarios').then(({ invalido }) => {
            loginPage.realizarLogin(invalido.email, invalido.senha)
        })

        loginPage.validarMensagemErro('E-mail ou senha inválidos.')
        cy.get('[data-cy="current-user"]').should('have.text', 'Visitante')
    })
})
