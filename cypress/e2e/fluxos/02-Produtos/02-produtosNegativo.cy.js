import LoginPage from '../../../support/pages/loginPage'
import ProdutosPage from '../../../support/pages/produtosPage'

describe('Cadastro negativo de produtos', () => {
    const loginPage = new LoginPage()
    const produtosPage = new ProdutosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
    })

    it('não permite cadastrar produtos com SKU já utilizado', () => {
        cy.fixture('produtos').then(({ skuDuplicado }) => {
            produtosPage.abrirFormulario()
            produtosPage.preencherFormulario(skuDuplicado)
            produtosPage.salvarProduto()
            produtosPage.validarSkuDuplicado()
        })
    })
})
