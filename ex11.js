const readline = require('readline-sync')

let arquivo = 20 
console.log("")
let baixando = readline.question("Quanto já foi abaixado: ")
console.log("")
let percentual = (baixando / arquivo) * 100
console.log("")
console.log(`foram baixados ${baixando}% de 20GB`)
console.log("")