const readline = require('readline-sync')

let livro = 300

let lido = readline.question(' páginas lidas: ')
console.log("")
let percentual = (lido / livro) * 100
console.log("")
console.log(`você leu ${percentual}% do livro`)
console.log("")