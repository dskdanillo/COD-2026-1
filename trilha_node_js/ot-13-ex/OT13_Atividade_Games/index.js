// 1. Importa o módulo Express, que já foi instalado via npm install express
const express = require("express");

// 2. Cria a aplicação (o "servidor") a partir do Express
const app = express();

// 3. Habilita o Express para entender requisições com corpo em JSON
//    (necessário para as rotas POST e PUT que recebem dados)
app.use(express.json());

// 4. Array que simula nosso "banco de dados" com 10 jogos cadastrados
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


// NOVIDADE DA OT 13: função de busca por título ou estúdio

// Assim como fizemos na API de UFs, criamos uma função separada para deixar o
// código organizado. Ela recebe o termo digitado (termoBusca) e devolve um NOVO
// array só com os jogos cujo título OU estúdio contenham esse termo.
const buscarGames = (termoBusca) => {
  return games.filter(game =>
    // .filter() percorre todo o array e mantém só os itens que passarem no teste.
    // Usamos toLowerCase() nos dois lados para a busca não ser case sensitive
    // (não importa se o usuário digita "valorant", "VALORANT" ou "Valorant").

    game.title.toLowerCase().includes(termoBusca.toLowerCase()) ||
    game.studio.toLowerCase().includes(termoBusca.toLowerCase())
    // O "||" (OU) faz o jogo entrar no resultado se o termo bater com o título
    // OU com o estúdio. Assim, buscar por "rockstar" também encontra "GTA V".
  );
};

// 5. Rota GET "/" -> lista todos os jogos, ou filtra se vier ?busca= na URL
app.get("/", (req, res) => {
  // 5.1 req.query.busca lê o parâmetro que vem depois do "?" na URL.
  //     Exemplo: /?busca=valorant  ->  req.query.busca === "valorant"
  const termoBusca = req.query.busca;

  // 5.2 Operador ternário: se veio um termo de busca, filtra o array com a
  //     função buscarGames; senão, usa o array completo sem filtro nenhum.
  const resultado = termoBusca ? buscarGames(termoBusca) : games;

  // 5.3 Se encontrou pelo menos 1 jogo, devolve o resultado em JSON.
  //     Se a busca não encontrou nada, devolve 404 com uma mensagem de erro.
  if (resultado.length > 0) {
    return res.json(resultado);
  } else {
    return res.status(404).json({ message: "Nenhum jogo encontrado" });
  }
});


// NOVIDADE DA OT 13: rota para buscar 1 único jogo pelo índice, com tratamento de erro


app.get("/:index", (req, res) => {  //Rota GET "/:index" -> retorna um jogo específico pela posição no array
                                   //Pega o índice que veio na URL (ex: /3 -> index = "3", sempre como texto)
  const { index } = req.params;

  
  const indexNumero = parseInt(index);  // 6.2 parseInt converte o texto para número. Se não for um número válido
   

  // 6.3 Verifica duas coisas ao mesmo tempo:
  //     - isNaN(indexNumero): o valor digitado não é um número válido
  //     - indexNumero < 0 || indexNumero >= games.length: o número é válido,
  //       mas está fora do intervalo de posições que existem no array
  //       (por exemplo, pedir /50 quando só existem 10 jogos, índices 0 a 9)
  
  if (isNaN(indexNumero) || indexNumero < 0 || indexNumero >= games.length) {
    // 6.4 Em qualquer um dos dois casos, o jogo não existe: retornamos 404
    return res.status(404).json({ message: "Jogo não encontrado" });
  }

  // 6.5 Se passou pela validação, o jogo existe nessa posição: retornamos ele
  const game = games[indexNumero];
  return res.json(game);
});

// 7. Rota POST "/" -> cadastra um novo jogo (feita na OT anterior, mantida aqui para contexto)
app.post("/", (req, res) => {
  // 7.1 Pega os dados enviados no corpo (body) da requisição
  const { title, studio, price } = req.body;
  // 7.2 Adiciona o novo jogo no final do array
  games.push({ title, studio, price });
  // 7.3 Retorna mensagem de sucesso
  return res.json({ message: "Jogo cadastrado com sucesso" });
});

// 8. Rota PUT "/:index" -> atualiza um jogo já existente (feita na OT anterior)
app.put("/:index", (req, res) => {
  // 8.1 Pega o índice que veio na URL (ex: /3 -> index = "3")
  const { index } = req.params;
  // 8.2 Pega os novos dados enviados no corpo da requisição
  const { title, studio, price } = req.body;
  // 8.3 Substitui o jogo na posição informada pelos novos dados
  games[index] = { title, studio, price };
  // 8.4 Retorna mensagem de sucesso
  return res.json({ message: "Jogo atualizado com sucesso" });
});

// 9. Rota DELETE "/:index" -> exclui um jogo existente pelo índice (assunto da OT anterior)
app.delete("/:index", (req, res) => {
  // 9.1 Pega o parâmetro "index" que vem dentro da URL (ex: /5 -> index = "5")
  const { index } = req.params;

  // 9.2 Usa o método splice() para remover 1 elemento a partir da posição "index"
  //     splice(posicaoInicial, quantidadeARemover)
  games.splice(index, 1);

  // 9.3 Retorna uma mensagem em JSON confirmando a exclusão
  return res.json({ message: "O Jogo foi deletado" });
});

// 10. Faz o servidor "escutar" (ficar ligado) na porta 3080
app.listen(3080, () => {
  // 10.1 Mensagem exibida no terminal assim que o servidor sobe
  console.log("Servidor rodando na porta 3080");
});


/*cd caminho/para/OT13_Atividade_Games
npm install
npm start
Testes:
bashcurl http://localhost:3080/
curl "http://localhost:3080/?busca=valorant"
curl "http://localhost:3080/?busca=rockstar"
curl "http://localhost:3080/?busca=zzz"
curl http://localhost:3080/2
curl http://localhost:3080/50
curl http://localhost:3080/abc*/