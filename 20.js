const prompt = require("prompt-sync")();

let lista_Sobreviventes = [];


function adicionar() {
    let nome = prompt("Digite o nome do sobrevivente: ");
    let idade = prompt("Digite a idade do sobrevivente: ");
    let altura = Number(prompt("Digite a altura do sobrevivente: "));
    let sangue = prompt("Digite o tipo de sangue do sobrevivente: ");

    let sobrevivente = { nome, idade, altura, sangue };
    lista_Sobreviventes.push(sobrevivente);

    console.log("Sobrevivente cadastrado com sucesso!\n");
}


function listar() {
    if (lista_Sobreviventes.length === 0) {
        console.log("Nenhum sobrevivente cadastrado ainda.\n");
        return;
    }

    console.log("\n--- LISTA DE SOBREVIVENTES ---");
    for (let i = 0; i < lista_Sobreviventes.length; i++) {
        let s = lista_Sobreviventes[i]; 
        console.log(`${i + 1}. Nome: ${s.nome} | Idade: ${s.idade} | Sangue: ${s.sangue}`);
    }
    console.log("-----------------------------");
}


function procurar() {
    let nomeBusca = prompt("Digite o nome do sobrevivente que deseja procurar: ");    

    let s = lista_Sobreviventes.find(s => s.nome.toLowerCase() === nomeBusca.toLowerCase());

    if (s) {
        console.log("\n--- Sobrevivente Encontrado ---");
        console.log(`Nome: ${s.nome} | Idade: ${s.idade} | Altura: ${s.altura}m | Sangue: ${s.sangue}\n`);
    } else {
        console.log(`Aviso: O sobrevivente "${nomeBusca}" não foi encontrado no sistema.\n`);
    }
}


function menu() {
    let opcao;

    do {
        console.log("SOBREVIVENCIA ZUMBI");
        console.log("1. Adicionar sobrevivente");
        console.log("2. Listar sobreviventes");
        console.log("3. Procurar sobrevivente");
        console.log("4. Sair do programa");
        
        opcao = prompt("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                adicionar();
                break;
            case "2":
                listar();
                break;
            case "3":
                procurar();
                break;
            case "4":
                console.log("Saindo do sistema... Boa sorte contra os zumbis!");
                break;
            default:
                console.log("Opção inválida");
        }

    } while (opcao !== "4"); 
}

menu();