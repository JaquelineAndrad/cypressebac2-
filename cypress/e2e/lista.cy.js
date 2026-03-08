/// <reference types="cypress" />

describe('Funcionalidade: Catálogo de livros', () => {

  beforeEach(() =>{
    cy.visit('catalog.html')
  })

 
  it.skip('Deve adicionar um livro à cesta', () => {
    cy.get('.btn-primary').first().click()
    cy.get('#cart-count').should('contain', '1')
  })

  it('Deve clicar em todos os botões "Adicionar à cesta"', () => {
    cy.get('.btn-primary').click({ multiple: true })
  })

  it('Deve clicar no primeiro botão "Adicionar à cesta"', () => {
    cy.get('.btn-primary').first().click()
  })

})
   