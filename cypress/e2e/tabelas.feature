#utf-8
# language: pt
Funcionalidade: Validações demoqa

  Cenário: Cadastrar uma tabela
    Dado que acesso o portal webtables
    Quando eu vou adicionar uma nova tabela
    E informo os dados validos para criação de uma nova tabela
    Então realizo a validação da criação da nova tabela

  Cenário: Dar erro no cadastro de uma nova tabela
    Dado que acesso o portal webtables
    Quando eu vou adicionar uma nova tabela
    E informo os dados incorretos
    Então exibido em tela que tem dados invalidos

  Cenário: Editar uma tabela já criado
    Dado que acesso o portal webtables
    Quando eu vou editar uma tabela já existente
    E altero os campos já existentes
    Então é exibido a alteração feita no registro

  Cenário: Excluir uma tabela já criado
    Dado que acesso o portal webtables
    Quando eu vou excluir uma tabela já existente
    Então é exibido a mensagem que foi excluido corretamente
