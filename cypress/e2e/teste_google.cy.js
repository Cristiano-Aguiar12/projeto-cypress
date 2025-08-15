describe('Teste Google', () => {
  it('Verifica se o título contém "Google"', () => {
    cy.visit('https://www.google.com')
    cy.title().should('include', 'Google')
  })
})