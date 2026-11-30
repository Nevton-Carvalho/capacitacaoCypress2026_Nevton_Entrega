import LoginPage from '../../../support/pages/loginPage'
import LivrosPage from '../../../support/pages/livrosPage'

describe('Cadastro negativo de livros', () => {
    const loginPage = new LoginPage()
    const livrosPage = new LivrosPage()

    beforeEach(() => {
        cy.visitCleanApp()
        loginPage.realizarLoginComUsuarioDemo()
    })

    it('não cadastra um livro sem título', () => {
        cy.fixture('livros').then(({ tituloObrigatorio }) => {
            livrosPage.abrirFormulario()
            livrosPage.preencherFormulario(tituloObrigatorio)
            livrosPage.salvarLivro()
            livrosPage.validarTituloObrigatorio()            
        })
    })
})
