const readline = require("readline-sync")

let nickname = readline.question("Digite o seu nome:")
let JogoFavorito = readline.question("Iforme o nome do jogo favorito :")
let PontuaçãoAtual = readline.questionFloat("Informe o a sua pontuação atual:")

console.log("====== Seu Perfil do jogador ====== ")

console.log(`nome de usuário: ${nickname}`)
console.log(`Jogo favorito: ${JogoFavorito}`)
console.log(`Pontuação atual: ${PontuaçãoAtual}` )
console.log("======= Resumo =======")
