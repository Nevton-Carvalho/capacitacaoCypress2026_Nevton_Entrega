import LoginPage from '../../../support/pages/loginPage'
import ProdutosPage from '../../../support/pages/produtosPage'

describe('Cadastro e consulta de produtos', () => {
    const loginPage = new LoginPage()
    const produtosPage = new ProdutosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
    })

    it('cadastra um produto e o encontra no estoque', () => {
        cy.fixture('produtos').then(({ cadastroValido }) => {
            produtosPage.abrirFormulario()
            produtosPage.preencherFormulario(cadastroValido)
            produtosPage.salvarProduto()
            produtosPage.validarProdutoNoEstoque(cadastroValido)
        })
    })
})
