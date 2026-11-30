import LoginPage from '../../../support/pages/loginPage'
import LivrosPage from '../../../support/pages/livrosPage'

describe('Cadastro e consulta de livros', () => {
    const loginPage = new LoginPage()
    const livrosPage = new LivrosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
    })

    it('cadastra um livro e o encontra no catálogo', () => {
        cy.fixture('livros').then(({ romance }) => {
            livrosPage.abrirFormulario()
            livrosPage.preencherFormulario(romance)
            livrosPage.salvarLivro()
            livrosPage.validarCadastroComSucesso()
            livrosPage.buscarLivro(romance.titulo)
            livrosPage.validarLivroNoCatalogo(romance)
        })
    })

})
