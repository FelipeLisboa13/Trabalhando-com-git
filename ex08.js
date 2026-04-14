const readline = require('readline-sync')

let idade = 18 
console.log("===== Verificação de idade =====")
console.log("")
let suaidade = readline.question("Qual e sua idade: ")
console.log("")
if(suaidade >= 18){
console.log("bom, você foi liberado, pode entrar")
    console.log("")
}else{
console.log("Você é menor de idade não pode entrar")
    console.log("")
}