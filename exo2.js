const readline = require("readline-sync")

let nome = readline.question("Digite o seu nome:")
let nomeDoPrato = readline.question("Iforme o nome do prato:")
let valorDoPrato = readline.questionFloat("Informe o valor do prato:")

console.log("====== RESUMO DO PEDIDO ====== ")

console.log(`Seu nome é: ${nome}`)
console.log(`O nome do prato é: ${nomeDoPrato}`)
console.log(`O valor do prato é: ${valorDoPrato}` )
console.log('A comanda foi marcada')
