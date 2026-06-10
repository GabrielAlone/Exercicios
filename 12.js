const prompt = require("prompt-sync")();

let jogador = 100;
let inimigo = 100;

do{

    jogador -= Math.floor(Math.random() * 10) + 1;
    inimigo -= Math.floor(Math.random() * 10) + 1;

    console.log(`HP jogador: ${jogador}  HP inimigo: ${inimigo}`);
    
    if (jogador <= 0){
        console.log("Jogador morreu.");
        console.log("DERROTA");
    }

    else if (inimigo <= 0){
        console.log("Inimigo morreu.");
        console.log("VITORIA");
    }

}

while (jogador > 0 && inimigo > 0); 