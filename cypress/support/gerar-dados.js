const { faker } = require("@faker-js/faker")
const fs = require("fs")

function gerarDadosAleatorios() {
  const dataOriginal = faker.date.birthdate({ min: 18, max: 30, mode: 'age' })
  const dia = dataOriginal.getDate()
  const ano = dataOriginal.getFullYear()
  const meses = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  const mes = meses[dataOriginal.getMonth()]
  const dataFormatada = `${dia} ${mes} ${ano}`
  const materiaFake = faker.helpers.arrayElements(['Maths', 'Physics', 'Computer Science', 'History'], { min: 1, max: 1 })
  const estadoCidade = {"NCR": ["Delhi", "Gurgaon", "Noida"],
    "Uttar Pradesh": ["Agra", "Lucknow", "Merrut"],
    "Haryana": ["Karnal", "Panipat"],
    "Rajasthan": ["Jaipur", "Jaiselmer"]
  }
  const estadoSelecionado = faker.helpers.arrayElement(Object.keys(estadoCidade))
  const cidadesDoEstado = estadoCidade[estadoSelecionado]
  const cidadeSelecionada = faker.helpers.arrayElement(cidadesDoEstado)
 
  const dados = {
    "usuario.aleatorio": {
      nome: faker.person.firstName(),
      ultimoNome: faker.person.lastName(),
      email: faker.internet.email(),
      genero: faker.helpers.arrayElement(['Male', 'Female', 'Other']),
      telefone: faker.string.numeric('#########'),
      dataNascimento: dataFormatada,
      dia: dia.toString(),
      mes: mes,
      ano: ano.toString(),
      materias: materiaFake.toString(),
      hobby: faker.helpers.arrayElement(['Sports', 'Reading', 'Music'], { min: 1, max: 3 }),
      foto: 'examplo.json',
      endereco: faker.location.streetAddress(),
      estado: estadoSelecionado,
      cidade: cidadeSelecionada,
      senha: faker.internet.password(),
      idade: faker.number.int({ min: 18, max: 60 }),
      salario: faker.number.int({ min: 1000, max: 10000 }),
      departamento: faker.commerce.department(),
      nomeUsuario: faker.person.firstName() + faker.person.lastName() + '100',
      nome2: faker.person.firstName(),
      ultimoNome2: faker.person.lastName(),
      email2: faker.internet.email(),
      idade2: faker.number.int({ min: 18, max: 60 }),
      salario2: faker.number.int({ min: 1000, max: 10000 }),
      departamento2: faker.commerce.department(),
    },
  }

  fs.writeFileSync("cypress.env.json", JSON.stringify(dados, null, 2))

  console.log("Arquivo cypress.env.json atualizado com dados aleatórios!")
}

module.exports = { gerarDadosAleatorios }
