import { Given, When, And, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Given ('que estou na pagina de criação do FORMS', () => {
    cy.visit('https://demoqa.com/automation-practice-form')
    
})

When ('preencho todas as informações do Forms com dados validos', () => {
    cy.dadosFormsValidos()

})

Then ('aparece em tela a mensagem Thaks for submitting the form', () => {
    cy.finalizadoComSucesso()
    
})