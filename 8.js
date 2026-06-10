const prompt = require("prompt-sync")();

num_secreto = 24;

let descobrir = Number(prompt("Digite qualquer número de (0 - 50): "));

while (descobrir != num_secreto){
    console.log("Tente novamente");
    descobrir = Number(prompt("Digite qualquer número de (0 - 50): "));
}

console.log("Parabéns você adivinhou o númerp secreto 24");