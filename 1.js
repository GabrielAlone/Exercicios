const prompt = require("prompt-sync")();


let idade = (prompt("Digite sua idade: "));
let pedra_magica = prompt("Você possui a pedra magica? (sim/nao): ");


if (idade > 16 && pedra_magica === "sim"){
    console.log("Entre no portal.");
}


else{
    console.log("Você não possui os requisitos exigidos.");
}
