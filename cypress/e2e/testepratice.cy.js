describe('Teste de Cadastro', () => {

  beforeEach(() => {
    cy.visit('https://automationpratice.com.br/register')
  })

  it('Deve realizar cadastro com sucesso', () => {
    // Preenchendo o campo de nome
    cy.get('#user').clear().type('Cristiano')

    // Preenchendo o campo de e-mail
    cy.get('#email').clear().type('teste@email.com')

    // Preenchendo o campo de senha
    cy.get('#password').clear().type('senhaSegura123')

    // Clicando no botão de cadastro
    cy.get('#btnRegister').click()

    // Verificando se a mensagem de sucesso aparece
    cy.contains('Cadastro realizado!').should('be.visible')
  })
})
