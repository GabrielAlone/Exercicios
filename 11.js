const prompt = require("prompt-sync")();

let escolha;

    console.log("Menu");
    console.log("1 - Abastecer");
    console.log("2 - Decolar");
    console.log("3 - Ver combustivel");
    console.log("4 - Sair");

do{
    escolha = Number(prompt("Digite um número: "))

    switch (escolha){
        case 1:
        console.log("Combustivel abastecido.");
        break;

        case 2:
            console.log("Decolando para a Lua!!!");
        break;

        case 3:
            console.log("Combustivel estavel");
            break;
        
        case 4:
            console.log("Você saiu do sistema");
            break;
    }
}

while (escolha != 4);