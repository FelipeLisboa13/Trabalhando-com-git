// const readline = require('readline-sync')

// let nome = readline.question("Digite o seu nome: ")

// console.log(`Bem vindo: ${nome}`)

// let senha = readline.question("digite sua senha:")

// console.log(`sua senha está correta: ${senha}`)


const readline = require('readline-sync')

let nome = readline.question("Digite seu nome:")
let Curso = readline.question("Qual é o seu Curso:")
let idade = readline.questionInt("Qual é sua idade:")

console.log("=====Sistema de Cadastro=====")
console.log(`Bem vindo: ${nome}`)
console.log(`Está cursando: ${Curso}`)
console.log(`você tem: ${idade} anos`)
console.log('O seu cadastro foi finalizado')

