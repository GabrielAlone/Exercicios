const prompt = require("prompt-sync")();

let palavra;

do{
    palavra = prompt("Digite uma palavra relacionada a magico: ");
    console.log("Tente novamente");
}

while (palavra != "abracadabra");
console.log("Parabéns você acertou a palavra ABRACADABRA");