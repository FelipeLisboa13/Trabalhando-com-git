const readline = require("readline-sync")

let objetivo = 500 

let valor = readline.questionFloat("Informe o valor depositado: ")

let diferencia = objetivo - valor 

console.log("")
console.log("----- Resutado -----")
console.log("")
console.log(`valor do deposito: ${valor}R$`)
console.log("")

if(valor >= objetivo){
console.log("Parabéns!! Você atingiu seu objetivo")

}else {
    console.log(`faltaram ${diferencia}R$ do seu objetivos`)
}

