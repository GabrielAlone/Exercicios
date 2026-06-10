const prompt = require("prompt-sync")();

let policial = 7;
let ladrao = 5;

let distancia_ladrao = ladrao + 100;

let rodada = 0;

while (policial != distancia_ladrao){
    console.log(`policial: ${policial} Ladrão: ${distancia_ladrao}`);
    policial += 7;
    distancia_ladrao += ladrao;
    rodada++
}

let total = rodada + 1;

console.log("Policial alcançou o ladrão");
console.log("Rodadas totais: ", + total);
