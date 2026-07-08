/*PARA RODAR:

-npm init -y

-npm install express

-npm install -g nodemon

-npx nodemon index.js
*/

// carrega o express - importa o módulo "express" que instala via npm
const express = require("express"); // require() é a forma do Node de importar bibliotecas/módulos

// instancio o express e carrego a biblioteca do express dentro dessa const app
const app = express(); // app agora é o nosso "servidor", com todos os métodos do Express disponíveis (get, post, listen, etc.)

// Lista de Games -> array de objetos JavaScript que vai servir como nossa "base de dados" simulada
// (atividade pedia no mínimo 10 jogos, então completei a lista até 12)
let games = [
    { title: "Sea of Thieves", studio: "Rare", price: 30 },         // cada objeto representa um jogo com título, estúdio e preço
    { title: "WOW", studio: "Blizzard", price: 120 },
    { title: "Valorant", studio: "Riot", price: 0 },
    { title: "COD", studio: "Activision", price: 200 },
    { title: "Minecraft", studio: "Mojang", price: 80 },
    { title: "Halo", studio: "Microsoft", price: 90 },
    { title: "GTA V", studio: "Rockstar Games", price: 70 },         
    { title: "The Witcher 3", studio: "CD Projekt Red", price: 50 },
    { title: "FIFA 24", studio: "EA Sports", price: 250 },
    { title: "League of Legends", studio: "Riot", price: 0 },
    { title: "Elden Ring", studio: "FromSoftware", price: 200 },
    { title: "Fortnite", studio: "Epic Games", price: 0 }
];

// app.get define uma ROTA do tipo GET (usada para buscar/ler dados)
app.get("/", (req, res) => {       // "/" é o caminho da rota (raiz do site); req = requisição recebida, res = resposta que vamos enviar
    res.json(games);                // res.json() converte nosso array JS em formato JSON e envia como resposta ao cliente
});

// app.listen "liga" o servidor e faz ele ficar escutando requisições em uma porta específica
app.listen(3080, () => {           // 3080 é o número da porta; o servidor ficará disponível em http://localhost:3080
    console.log("Servidor rodando!"); // mensagem exibida no terminal apenas para confirmar que o servidor subiu corretamente
});
