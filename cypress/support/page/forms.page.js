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


Cypress.Commands.add('dadosFormsValidos', () =>{
    cy.get(NOME).type(usuario.nome)
    cy.get(ULTIMO_NOME).type(usuario.ultimoNome)
    cy.get(TELA_FORM).contains(usuario.genero).click()
    cy.get(TELEFONE).type(usuario.telefone)
    cy.get(INPUT_ANIVERSARIO).click()
    cy.get(MES).select(usuario.mes)
    cy.get(ANO).select(usuario.ano)
    cy.get(DIA).contains(20).click()
    cy.get(TELA_FORM).click()
    cy.get(SUBJETIVO).type(usuario.materias)
    cy.get(SUBJETIVO).type(`{enter}`)
    cy.get(HOBBIE).contains(usuario.hobby).click()
    cy.get(UPLOAD_ARQUIVO).selectFile('./arquivos/teste.jpeg')
    cy.get(ENDERECO).type(usuario.endereco)
    cy.get(ESTADO).click()
    cy.contains(usuario.estado).click()
    cy.get(CIDADE).click()
    cy.contains(usuario.cidade).click()
    cy.get(BTN_SUBMIT).click()

})

Cypress.Commands.add('finalizadoComSucesso', () =>{
    cy.get('#example-modal-sizes-title-lg').should('contain','Thanks for submitting the form')
    cy.log('Processo finalizado com sucesso!!!')
})