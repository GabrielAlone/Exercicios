const prompt = require("prompt-sync")();

function nivel_poder (forca, velocidade){
    return forca * velocidade;
}

let forca = Number(prompt("Digite sua força: "));
let velocidade = Number(prompt("Digite sua velocidade: "));

console.log("Nivel de Poder: ", + nivel_poder(forca, velocidade));