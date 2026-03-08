/// <reference types="cypress" />

describe('Login', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('Deve efetuar login com sucesso usando custom command', () => {
    cy.login('jaque123@email.com', '123Jaque**')
    cy.url().should('include', 'dashboard')
  })

  it('Deve exibir mensagem de erro ao tentar login com senha inválida', () => {
    cy.login('jaque123@email.com', 'senhaErrada123')
    cy.validarMensagemErroLogin('Email ou senha incorretos.')
    cy.url().should('not.include', 'dashboard')
  })

  afterEach(function () {
    if (this.currentTest.state === 'failed') {
      cy.screenshot()
    }
  })

})