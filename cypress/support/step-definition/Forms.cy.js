import { Given, When, And, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Given ('que estou no portal webtables', () => {
    cy.visit('/')
})

When('navego pelas abas e clico na opção Pratice FORMS', () => {
    cy.caminhoForms()
})


Then('aparece em tela todos os campos para um novo FORMS', () => {
    cy.paginaForms()
})