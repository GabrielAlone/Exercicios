const prompt = require("prompt-sync")();


console.log("temperatura (numero inteiro)");
console.log("barulho (numero inteiro)");
console.log("horario (siga a o exemplo --> 12:00)");


let temperatura = Number(prompt("Digite a temperatura: "));
let barulho = Number(prompt("Digite o nivel do barulho: "));
let horario = prompt("Digite o Horario: ");

if (temperatura > 35 || barulho > 80 || horario != "00:00"){
    console.log("O dragão acordou!!!");
}


else{
    console.log("O dragão dorme");
}
