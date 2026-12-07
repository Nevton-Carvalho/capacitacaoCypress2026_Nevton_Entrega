import LoginPage from '../../../support/pages/loginPage'
import EstoquePage from '../../../support/pages/estoquePage'

describe('Consulta e ajuste de estoque', () => {
    const loginPage = new LoginPage()
    const estoquePage = new EstoquePage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
        estoquePage.abrirConsulta()
    })

    it('atualiza a quantidade de um produto com valor válido', () => {
        cy.window().then((window) => {
            cy.stub(window, 'prompt').returns('7')
        })
        estoquePage.ajustarQuantidade('NOTE-001')
        estoquePage.validarQuantidade('NOTE-001', '7')
        cy.get('[data-cy="toast"]').should('have.text', 'Estoque atualizado!')
    })
})
