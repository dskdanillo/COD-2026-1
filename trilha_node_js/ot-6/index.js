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
app.post("/novogame", (req, res) => {        // "/novogame" é o caminho dessa rota; só pode ser acessada via 
                                            // Thunder Client, Postman, etc (não pelo navegador digitando a URL)

    let title = req.body.title;               // pega o campo "title" enviado no corpo (body) da requisição
    let studio = req.body.studio;             // pega o campo "studio" enviado no corpo da requisição
    let price = req.body.price;               // pega o campo "price" enviado no corpo da requisição

    // object shorthand: como os nomes das variáveis são iguais aos nomes das propriedades, podemos simplificar
    let newGame = { title, studio, price };   // equivalente a { title: title, studio: studio, price: price }

    games.push(newGame);                      // adiciona o novo objeto "newGame" ao final do array "games", em memória

    res.send("OK");                            // OBRIGATÓRIO enviar uma resposta, senão a requisição trava até dar timeout
});

// app.listen "liga" o servidor e faz ele ficar escutando requisições em uma porta específica
app.listen(3080, () => {           // 3080 é o número da porta; o servidor ficará disponível em http://localhost:3080
    console.log("Servidor rodando!"); // mensagem exibida no terminal apenas para confirmar que o servidor subiu corretamente
});

/*3. Inicialize o projeto (cria o package.json):
npm init -y

4. Instale o Express:
npm install express

5. Instale o Nodemon globalmente (se ainda não tiver):
npm install -g nodemon

6. Rode o servidor:
npx nodemon index.js

Se tudo der certo, o terminal deve mostrar:
[nodemon] starting `node index.js`
Servidor rodando!
Aí você acessa http://localhost:3080 no navegador (deve listar os jogos) e testa a rota POST http://localhost:3080/novogame pelo Thunder Client.

2️ Agora, como inserir um jogo (passo a passo no Thunder Client)
Passo 1: Clique no ícone do raio (Thunder Client) na lateral do VS Code
Passo 2: Clique em "New Request"
Passo 3: Mude o método de GET para POST (tem um menu dropdown do lado esquerdo da URL)
Passo 4: Na barra de URL, digite:
http://localhost:3080/novogame
Passo 5: Clique na aba "Body" (logo abaixo da URL)
Passo 6: Dentro de Body, clique na opção "JSON"
Passo 7: No campo de texto que aparece, digite:
json{
  "title": "FIFA 19",
  "studio": "EA",
  "price": 25
}
Passo 8: Clique no botão "Send"
Passo 9: Do lado direito deve aparecer a resposta OK
Passo 10: Agora vá na outra aba (a rota GET, http://localhost:3080/) e clique em Send de novo — o jogo "FIFA 19" deve aparecer no final da lista!
 */