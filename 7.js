const prompt = require("prompt-sync")();

let bateria = Number(prompt("Digite a bateria do seu robo (1 - 100): "));

while (bateria <= 100){
    console.log(`Carregando: ${bateria}%`);
    bateria += 10;
}

console.log("Carga completa: 100%");
