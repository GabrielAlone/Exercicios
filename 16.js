const prompt = require("prompt-sync")();

function gritar(palavra){
    return palavra.toUpperCase();
}

let palavra = prompt("Digite uma palavra ou frase: ");

console.log(gritar(palavra));

