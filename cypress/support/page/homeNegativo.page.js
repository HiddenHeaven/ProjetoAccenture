// const BTN_ADD = "#addNewRecordButton";
// const PAGINA_INICIAL = ".text-center";
// const NOME = "#firstName";
// const ULTIMO_NOME = "#lastName";
// const EMAIL = "#userEmail";
// const IDADE = "#age";
// const SALARIO = "#salary";
// const DEPARTAMENTO = "#department";
// const REGISTRO_FORM = "#registration-form-modal";
// const BTN_SUBMIT = "#submit";
// const TABELA_VALOR = ":nth-child(4)"
// const usuario = Cypress.env("usuario.aleatorio");
// const CELULAR = '#userNumber'
// const MATERIAIS = '.subjects-auto-complete__value-container'
// const ENDERECO = '#currentAddress'
// const TELA_FORM = '.practice-form-wrapper'
// const TELEFONE = '#userNumber'
// const INPUT_ANIVERSARIO = '#dateOfBirthInput'
// const SUBJETIVO = '#subjectsInput'
// const UPLOAD_ARQUIVO = '#uploadPicture'
// const HOBBIE = '#hobbiesWrapper'
// const MES = '.react-datepicker__month-select'
// const ANO = '.react-datepicker__year-select'
// const DIA = '.react-datepicker__day:not(.react-datepicker__day--outside-month)'
// const ESTADO = '#state'
// const CIDADE = '#city'
// const EDITAR = '#edit-record-3'

// Cypress.Commands.add("dadosIncorretos", () => {
//   cy.get(NOME).type('Teste<> <L', {log:false});
//   cy.get(ULTIMO_NOME).type('Teste -o0¹', {log:false});
//   cy.get(EMAIL).type('testedemail.email', {log:false});
//   cy.get(IDADE).type('39098', {log:false});
//   cy.get(SALARIO).type('390.01', {log:false});
//   cy.get(DEPARTAMENTO).type('@><))(kcozkx', {log:false});
//   cy.get(BTN_SUBMIT).click();
// });

// Cypress.Commands.add("validacaoNegativa", () =>{
//     cy.get(BTN_SUBMIT).should('be.visible')
//     cy.log("Dados informados são invalidos!!!")
    
// })


// Cypress.Commands.add("editarTabela")