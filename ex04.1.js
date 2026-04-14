const readline = require ('readline-sync')

let meta = 10000 

let passos = readline.questionInt("Quantos passos você deu hoje?: ")

let diferencia = meta - passos 

console.log("===== Resultado =====")

if(passos >= meta){
    console.log("Parabéns!! Você atingiu a meta")
    console.log(`Você passou ${Math.abs(diferencia)}passos da meta `)
}else {
    console.log(`faltaram ${diferencia}passos`)
}