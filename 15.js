let pilotos = ["Carlos", "Lucas", "Rafael", "Bruno", "Matheus", "Gabriel", "Felipe", "Thiago"];
let tempos = [82, 95, 78, 88, 91, 75, 84, 97];

let menor = 0;
let maior = 0;
let soma = 0;

for (let i = 0; i < tempos.length; i++) {
    soma += tempos[i];

    if (tempos[i] < tempos[menor]) {
        menor = i;
    }

    if (tempos[i] > tempos[maior]) {
        maior = i;
    }
}

let media = soma / tempos.length;

console.log("Campeão:", pilotos[menor], "-", tempos[menor]);
console.log("Último:", pilotos[maior], "-", tempos[maior]);
console.log("Média:", media);