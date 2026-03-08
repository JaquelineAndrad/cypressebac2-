import { faker } from '@faker-js/faker'

describe('Testes End To End do fluxo de cadastro e login', () => {

  it('Deve fazer o cadastro e validar o login com o usuário cadastrado', () => {
    // gera dados dinâmicos
    const nome = faker.person.fullName()
    const email = faker.internet.email()
    const telefone = faker.phone.number('119########')
    const senha = '123Jaque**'

    // acessa a tela de cadastro
    cy.visit('/register.html')
    cy.cadastro(nome, email, telefone, senha, senha)
    cy.url().should('include', '/dashboard.html')

    // volta para login para validar login com o usuário criado
    cy.visit('/login.html')
    cy.login(email, senha)
    cy.url().should('include', '/dashboard.html')
  })

})