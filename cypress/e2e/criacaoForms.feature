#utf-8
# language: pt
Funcionalidade: Validações demoqa

  Cenário: Criar um FORMS com sucesso
    Dado que estou na pagina de criação do FORMS
    Quando preencho todas as informações do Forms com dados validos
    Então aparece em tela a mensagem Thaks for submitting the form

  Cenário: Criar um usuario
    Dado que estou na pagina de criação de usuario
    Quando quando clico para criar um novo usuario
    E digito todas as solicitações corretamente
    E marco que nao sou um robo
    E clico em register
    Então é exibido em tela a menssagem User Register Successfully
