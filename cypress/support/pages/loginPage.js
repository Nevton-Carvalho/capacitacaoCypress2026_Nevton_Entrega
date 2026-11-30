class LoginPage {
    elementos = {
        campoEmail: '[data-cy="login-email"]',
        campoSenha: '[data-cy="login-password"]',
        botaoEntrar: '[data-cy="login-submit"]',
        usuarioLogado: '[data-cy="current-user"]',
        mensagem: '[data-cy="login-message"]',
    }

    preencherCampoEmail(email) {
        cy.get(this.elementos.campoEmail).clear().type(email)
    }

    preencherCampoSenha(senha) {
        cy.get(this.elementos.campoSenha).clear().type(senha)
    }

    realizarLogin(email, senha) {
        this.preencherCampoEmail(email)
        this.preencherCampoSenha(senha)
        this.clicarNoBotaoEntrar()
    }

    realizarLoginComUsuarioDemo() {
        cy.fixture('usuarios').then(({ valido }) => {
            this.realizarLogin(valido.email, valido.senha)
        })
    }

    clicarNoBotaoEntrar() {
        cy.get(this.elementos.botaoEntrar).click()
    }

    validarUsuarioLogado(nome) {
        cy.get(this.elementos.usuarioLogado).should('be.visible').and('have.text', nome)
    }

    validarMensagemErro(texto) {
        cy.get(this.elementos.mensagem).should('be.visible').and('have.text', texto)
    }
}

export default LoginPage