const prompt = require("prompt-sync")();

function criar_nome(silaba_1, silaba_2, silaba_3) {
    
    let lista = [silaba_1, silaba_2, silaba_3];
    lista.sort(() => Math.random() - 0.5);

    return lista.join("");
}

let silaba_1 = prompt("Digite uma silaba: ");
let silaba_2 = prompt("Digite outra silaba: ");
let silaba_3 = prompt("Digite a ultima silaba: ");

console.log("Nome criado: " + criar_nome(silaba_1, silaba_2, silaba_3));