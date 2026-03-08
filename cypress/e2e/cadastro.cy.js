describe('Funcionalidade: Cadastro', () => {

  beforeEach(() => {
    cy.visit('/register.html')
  })

  it('Deve realizar cadastro com sucesso usando custom command', () => {

    cy.cadastro(
      'Jaqueline Andrade',
      'jaque123@email.com',
      '11999999999',
      '123Jaque**',
      '123Jaque**'
    )

    cy.get('.alert-success')
      .should('be.visible')
      .and('contain', 'Cadastro realizado com sucesso')

  })

})