const prompt = require("prompt-sync")();


console.log("Classes: (Guerreiro/Mago/Arqueiro)")
let classe = prompt("Digite a sua classe: ");


if (classe === "Guerreiro"){
    console.log("Arma principal: ESPADA");
}


else if (classe === "Mago"){
    console.log("Arma principal: CAJADO");
}


else if (classe === "Arqueiro"){
    console.log("Arma principal: ARCO");
}
