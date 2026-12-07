import LoginPage from '../../../support/pages/loginPage'
import EstoquePage from '../../../support/pages/estoquePage'

describe('Ajustes negativos de estoque', () => {
    const loginPage = new LoginPage()
    const estoquePage = new EstoquePage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
        estoquePage.abrirConsulta()
    })

    it('rejeita quantidade negativa e mantém o estoque inalterado', () => {
        cy.window().then((window) => {
            cy.stub(window, 'prompt').returns('-1')
        })
        estoquePage.ajustarQuantidade('NOTE-001')
        cy.get('[data-cy="toast"]')
            .should('have.text', 'Informe uma quantidade inteira igual ou maior que zero.')
        estoquePage.validarQuantidade('NOTE-001', '12')
    })
})
