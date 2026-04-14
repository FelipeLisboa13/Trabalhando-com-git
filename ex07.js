const readline = require('readline-sync')

let nota = 7 
console.log("===== Verificação da Nota Final =====")
console.log("")
let suanota = readline.question("Digite sua nota: ")
console.log("")
if(suanota >= 7){
console.log("muito bem voce foi Aprovado")
console.log("")
}else{
console.log("Voce foi Reprovado")
console.log("")
}
