// carregando o express -> importamos o módulo "express" que instalamos via npm
const express = require("express"); // require() é a forma do Node de importar bibliotecas/módulos

// instancio o express e carrego a biblioteca do express dentro dessa const app
const app = express(); // app agora é o nosso "servidor", com todos os métodos do Express disponíveis (get, post, listen, etc.)

// app.use registra um MIDDLEWARE -> uma função que roda ANTES das rotas serem processadas
app.use(express.json()); // ensina o Express a entender JSON enviado no corpo (body) das requisições, populando req.body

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

// app.post define uma ROTA do tipo POST (usada para ENVIAR/CRIAR dados no servidor)
app.post("/novogame", (req, res) => {        // "/novogame" é o caminho dessa rota; só pode ser acessada via Thunder Client, Postman, etc (não pelo navegador digitando a URL)
    let title = req.body.title;               // pega o campo "title" enviado no corpo (body) da requisição
    let studio = req.body.studio;             // pega o campo "studio" enviado no corpo da requisição
    let price = req.body.price;               // pega o campo "price" enviado no corpo da requisição

    // object shorthand: como os nomes das variáveis são iguais aos nomes das propriedades, podemos simplificar
    let newGame = { title, studio, price };   // equivalente a { title: title, studio: studio, price: price }

    games.push(newGame);                      // adiciona o novo objeto "newGame" ao final do array "games", em memória

    res.send("OK");                            // OBRIGATÓRIO enviar uma resposta, senão a requisição trava até dar timeout
});

// app.put define uma ROTA do tipo PUT (usada para ATUALIZAR/EDITAR um dado já existente)
app.put("/novogame/:index", (req, res) => {    // ":index" é um PARÂMETRO de rota -> parte variável da URL (ex: /novogame/5)
    const { index } = req.params;               // req.params contém os parâmetros capturados da URL; aqui extraímos o valor de ":index"

    let title = req.body.title;                 // pega o novo título enviado no corpo da requisição
    let studio = req.body.studio;               // pega o novo estúdio enviado no corpo da requisição
    let price = req.body.price;                 // pega o novo preço enviado no corpo da requisição

    games[index] = { title, studio, price };     // substitui o objeto inteiro que está na posição "index" do array por um novo objeto

    return res.json(games);                      // retorna a lista COMPLETA já atualizada, em formato JSON, como resposta
});

// app.listen "liga" o servidor e faz ele ficar escutando requisições em uma porta específica
app.listen(3080, () => {           // 3080 é o número da porta; o servidor ficará disponível em http://localhost:3080
    console.log("Servidor rodando!"); // mensagem exibida no terminal apenas para confirmar que o servidor subiu corretamente
});


/*
npm init -y
npm install express
npx nodemon index.js

[nodemon] starting `node index.js`
Servidor rodando!
 Não feche esse terminal nem mexa nele — deixe rodando.

4️ Ver os jogos atuais e seus índices
Abra o Thunder Client (ícone do raio na lateral) → New Request:

Método: GET
URL: http://localhost:3080/
Clique em Send

Anote o índice de cada jogo (o 1º item é índice 0, o 2º é 1, etc).
5️ Editar um jogo (repita esse passo 5 vezes, para 5 jogos diferentes)
Crie uma New Request:

Mude o método para PUT
URL: http://localhost:3080/novogame/0 (troque o 0 pelo índice do jogo que vai editar)
Clique na aba Body → escolha JSON
Digite o novo jogo:

json{
  "title": "Nome do jogo novo",
  "studio": "Estúdio novo",
  "price": 50
}

Clique em Send

A resposta já deve trazer a lista inteira atualizada. */