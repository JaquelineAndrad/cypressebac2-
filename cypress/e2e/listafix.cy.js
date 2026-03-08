/// <reference types="cypress" />

describe('Fluxo completo de reserva de livros', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  it('deve fazer login, acessar o catálogo, reservar livros, remover um e finalizar', () => {

    // Carrega os dados da fixture
    cy.fixture('livros').then((dados) => {

  
      cy.login('jaque123@email.com', '123Jaque**')

      // Confirma que o login funcionou
      cy.url().should('include', 'dashboard')

      cy.get(':nth-child(1) > .nav-link').click()


      // Clica no botão "Explorar Catálogo"
      cy.get('.hero-btn-primary').click()

      // Confirma que chegou na página do catálogo
      cy.url().should('include', 'catalog')

    
      // Percorre os livros definidos na fixture
      dados.livrosParaAdicionar.forEach((posicao) => {

        // Entra no card do livro daquela posição
        cy.get(`:nth-child(${posicao}) > .card > .card-body`).within(() => {

          // Valida que o título está visível
          cy.get('.card-title > .text-dark')
            .should('be.visible')
            .and('not.be.empty')

          // Clica no botão de adicionar à cesta
          cy.get('.mt-auto > .d-grid > .btn-primary').click()
        })
      })

  
      // 5. ABRIR A CESTA
 
      cy.get(':nth-child(2) > .nav-link').click()

  
      // 6. REMOVER 1 LIVRO

      cy.get(`:nth-child(${dados.indiceLivroParaRemoverNaCesta}) > .card-body > .row > .col-md-3 > :nth-child(1) > .btn-outline-danger > .fas`)
        .click()


      // 7. FINALIZAR RESERVA

      cy.get('#checkout-btn').click()

    })
   cy.get('#terms-agreement').click()
   cy.get('#confirm-reservations-btn').click()
   cy.get('.confirmation-card').should('be.visible')
   cy.get('.confirmation-card > h2')
    .should('be.visible')
    .and('contain', 'Reservas Confirmadas!')
      })

  afterEach(function () {
    if (this.currentTest.state === 'failed') {
      cy.screenshot()
    }
  })

})