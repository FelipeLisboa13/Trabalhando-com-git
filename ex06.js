const readline = require("readline-sync")

let tempo = 40 

let horas = readline.questionFloat("Tempo de Estudo: ")

let diferencia = tempo - horas 

console.log("")
console.log('----- Resutado -----')
console.log("")
console.log(`Tempo de Horas estudadas: ${horas} horas`)
console.log("")

if(horas >= tempo){
    console.log("")
console.log("Você estudou por 40 horas parabéns")
     console.log("")
console.log(`Você passou ${Math.abs(diferencia)} horas do tempo de estudo`)
}else{
    console.log(`faltaram ${diferencia} horas do tempo de estudos`)
}
