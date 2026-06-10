const prompt = require("prompt-sync")();

let planetas = [
    "Mercúrio",
    "Vênus",
    "Terra",
    "Marte",
    "Júpiter",
    "Saturno",
    "Urano",
    "Netuno",
    "Plutão",
    "Ceres"
];

for (let i = 0; i < planetas.length; i++) {
    if (planetas[i][0] === "M") {
        console.log(planetas[i]);
    }
}