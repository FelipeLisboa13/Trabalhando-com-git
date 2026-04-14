const readline = require('readline-sync')

let Fretegratis = 100

let valor = readline.question("Qual e o valor da sua compra: ")
console.log("")
let diferencia = Fretegratis - valor
console.log("")
if(valor > Fretegratis){
    console.log("Parabens voce tem o frete Grátis")
console.log("")
}else{
    console.log(`Faltaram ${diferencia}R$ para o seu frete grátis`)
    console.log("")
}