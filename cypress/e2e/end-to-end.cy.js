describe('Testes End To End do fluxo de cadastro e login', () => {

  it('Deve fazer o cadastro e validar o login com o usuário cadastrado', () => {
    const nome = 'Jaqueline Andrade'
    const email = `jaque${Date.now()}@email.com`
    const telefone = '11999999999'
    const senha = '123Jaque**'

    cy.visit('/register.html')
    cy.cadastro(nome, email, telefone, senha, senha)
    cy.url().should('include', '/dashboard.html')

    // volta para a página de login para validar login manualmente
    cy.visit('/login.html')
    cy.login(email, senha)
    cy.url().should('include', '/dashboard.html')
  })

})