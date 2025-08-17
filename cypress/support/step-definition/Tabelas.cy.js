import { Given, When, And, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Given('que acesso o portal webtables', () =>{
    cy.visit('/')
})

When('eu vou adicionar uma nova tabela', () =>{
    cy.adicionarNovo()
})

And('informo os dados validos para criação de uma nova tabela', () =>{
    cy.informacoesTabela()
})

Then('realizo a validação da criação da nova tabela', () =>{
    cy.validarCriacao()
})


And('informo os dados incorretos', () =>{
    cy.dadosIncorretos()
    
})


Then('exibido em tela que tem dados invalidos', () =>{
    cy.validacaoNegativa()

})

When('eu vou editar uma tabela já existente', () =>{
    cy.botaoEditar()
})

And('altero os campos já existentes', () =>{
    cy.editarTabela()    
})

Then('é exibido a alteração feita no registro', () =>{
    cy.validarAlteracao()
    
})


When('eu vou excluir uma tabela já existente', () => {
    cy.deletarTabela()
})

Then('é exibido a mensagem que foi excluido corretamente', () =>{
    cy.validarExclusao()
})