// Importa o módulo Express, que já foi instalado via npm install express
const express = require("express");

// Cria a aplicação (o "servidor") a partir do Express
const app = express();

// Habilita o Express para entender requisições com corpo em JSON
//    (necessário para as rotas POST e PUT que recebem dados)
app.use(express.json());

//  Array que simula nosso "banco de dados" com 10 jogos cadastrados
//    Cada posição do array é um índice: 0, 1, 2, 3 ... 9
const games = [
  { title: "Sea of Thieves", studio: "Rare",       price: 30  }, // índice 0
  { title: "WOW",            studio: "Blizzard",   price: 120 }, // índice 1
  { title: "Valorant",       studio: "Riot",        price: 0   }, // índice 2
  { title: "COD",            studio: "Activision", price: 200 }, // índice 3
  { title: "Minecraft",      studio: "Mojang",      price: 80 }, // índice 4
  { title: "Halo",           studio: "Microsoft",   price: 90 }, // índice 5
  { title: "FIFA",           studio: "EA Sports",   price: 150}, // índice 6
  { title: "GTA V",          studio: "Rockstar",    price: 100}, // índice 7
  { title: "Fortnite",       studio: "Epic Games",  price: 0  }, // índice 8
  { title: "Rocket League",  studio: "Psyonix",     price: 20 }, // índice 9
];


app.get("/", (req, res) => {  // 5. Rota GET "/" -> lista todos os jogos cadastrados no array
  // 5.1 Retorna o array 'games' inteiro, convertido em JSON, para quem fez a requisição
  return res.json(games);
});

// 6. Rota POST "/" -> cadastra um novo jogo (feita na OT anterior, mantida aqui para contexto)
app.post("/", (req, res) => {
  // 6.1 Pega os dados enviados no corpo (body) da requisição
  const { title, studio, price } = req.body;
  // 6.2 Adiciona o novo jogo no final do array
  games.push({ title, studio, price });
  // 6.3 Retorna mensagem de sucesso
  return res.json({ message: "Jogo cadastrado com sucesso" });
});

// 7. Rota PUT "/:index" -> atualiza um jogo já existente (feita na OT anterior)
app.put("/:index", (req, res) => {
  // 7.1 Pega o índice que veio na URL (ex: /3 -> index = "3")
  const { index } = req.params;
  // 7.2 Pega os novos dados enviados no corpo da requisição
  const { title, studio, price } = req.body;
  // 7.3 Substitui o jogo na posição informada pelos novos dados
  games[index] = { title, studio, price };
  // 7.4 Retorna mensagem de sucesso
  return res.json({ message: "Jogo atualizado com sucesso" });
});

// 8. Rota DELETE "/:index" -> exclui um jogo existente pelo índice (assunto desta OT)
app.delete("/:index", (req, res) => {
  // 8.1 Pega o parâmetro "index" que vem dentro da URL (ex: /5 -> index = "5")
  const { index } = req.params;

  // 8.2 Usa o método splice() para remover 1 elemento a partir da posição "index"
  //     splice(posicaoInicial, quantidadeARemover)
  games.splice(index, 1);

  // 8.3 Retorna uma mensagem em JSON confirmando a exclusão
  return res.json({ message: "O Jogo foi deletado" });
});

// 9. Faz o servidor "escutar" (ficar ligado) na porta 3080
app.listen(3080, () => {
  // 9.1 Mensagem exibida no terminal assim que o servidor sobe
  console.log("Servidor rodando na porta 3080");
});
