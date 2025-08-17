const BTN_ADD = "#addNewRecordButton"
const PAGINA_INICIAL = ".text-center"
const NOME = "#firstName"
const ULTIMO_NOME = "#lastName"
const EMAIL = "#userEmail"
const IDADE = "#age"
const SALARIO = "#salary"
const DEPARTAMENTO = "#department"
const REGISTRO_FORM = "#registration-form-modal"
const BTN_SUBMIT = "#submit"
const TABELA_VALOR = ":nth-child(4)"
const usuario = Cypress.env("usuario.aleatorio")
const CELULAR = '#userNumber'
const MATERIAIS = '.subjects-auto-complete__value-container'
const ENDERECO = '#currentAddress'
const TELA_FORM = '.practice-form-wrapper'
const TELEFONE = '#userNumber'
const INPUT_ANIVERSARIO = '#dateOfBirthInput'
const SUBJETIVO = '#subjectsInput'
const UPLOAD_ARQUIVO = '#uploadPicture'
const HOBBIE = '#hobbiesWrapper'
const MES = '.react-datepicker__month-select'
const ANO = '.react-datepicker__year-select'
const DIA = '.react-datepicker__day:not(.react-datepicker__day--outside-month)'
const ESTADO = '#state'
const CIDADE = '#city'
const BTN_EDITAR = '#edit-record-3'
const TABELA_VALOR2 = ":nth-child(3)"
const DELETE = '#delete-record-3'


Cypress.Commands.add("adicionarNovo", () => {
  cy.get(PAGINA_INICIAL).should("contain", "Web Tables").and("be.visible")
  cy.get(BTN_ADD).click()
})

Cypress.Commands.add("informacoesTabela", () => {
  cy.get(NOME).type(usuario.nome, {log:false})
  cy.get(ULTIMO_NOME).type(usuario.ultimoNome, {log:false})
  cy.get(EMAIL).type(usuario.email, {log:false})
  cy.get(IDADE).type(usuario.idade, {log:false})
  cy.get(SALARIO).type(usuario.salario, {log:false})
  cy.get(DEPARTAMENTO).type(usuario.departamento, {log:false})
  cy.get(BTN_SUBMIT).click()
})

Cypress.Commands.add("validarCriacao", () => {
  cy.get(TABELA_VALOR).should("contain", usuario.nome).and("be.visible")
  cy.log("Cadastro realizado com sucesso.")
})

Cypress.Commands.add("caminhoForms", () =>{
  cy.contains('.header-text', 'Elements').click()
  cy.contains('.header-text', 'Forms').click()
  cy.contains('li', 'Practice Form').click()
  cy.visit('https://demoqa.com/automation-practice-form')

})

Cypress.Commands.add("paginaForms", () => {
  cy.contains('.text-center', 'Practice Form')
     cy.log("Você esta na página do FORMS!")
})

Cypress.Commands.add("dadosIncorretos", () => {
  cy.get(NOME).type('Teste<> <L', {log:false})
  cy.get(ULTIMO_NOME).type('Teste -o0¹', {log:false})
  cy.get(EMAIL).type('testedemail.email', {log:false})
  cy.get(IDADE).type('39098', {log:false})
  cy.get(SALARIO).type('390.01', {log:false})
  cy.get(DEPARTAMENTO).type('@><))(kcozkx', {log:false})
  cy.get(BTN_SUBMIT).click()
})

Cypress.Commands.add("validacaoNegativa", () =>{
    cy.get(BTN_SUBMIT).should('be.visible')
    cy.log("Dados informados são invalidos!!!")
    
})


Cypress.Commands.add("botaoEditar", () =>{
  cy.get(BTN_EDITAR).click()
})

Cypress.Commands.add("editarTabela", () =>{
  cy.get(NOME).clear().type(usuario.nome2, {log:false})
  cy.get(ULTIMO_NOME).clear().type(usuario.ultimoNome2, {log:false})
  cy.get(EMAIL).clear().type(usuario.email2, {log:false})
  cy.get(IDADE).clear().type(usuario.idade2, {log:false})
  cy.get(SALARIO).clear().type(usuario.salario2, {log:false})
  cy.get(DEPARTAMENTO).clear().type(usuario.departamento2, {log:false})
  cy.get(BTN_SUBMIT).click()
})


Cypress.Commands.add("validarAlteracao", () => {
  cy.get(TABELA_VALOR2).should("contain", usuario.nome2).and("be.visible")
  cy.log("Alteração realizada com sucesso!!")
})

Cypress.Commands.add("deletarTabela", ()=> {
  cy.get(DELETE).click()
})

Cypress.Commands.add("validarExclusao", () =>{
  cy.get(TABELA_VALOR2).contains('kierra@example.com').should('not.exist')
  cy.log("Tabela excluida com sucesso!!!")
})

