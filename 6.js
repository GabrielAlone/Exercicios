const prompt = require("prompt-sync")();


for (let i = 0; i < 50; i++){


    let asteroide = Math.floor(Math.random() * 10) + 1;
    console.log("☄".repeat(asteroide));
}
