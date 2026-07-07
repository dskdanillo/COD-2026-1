// 1. Importa o Express (precisa ter rodado "npm install express" antes)
const express = require("express");

// 2. Cria a aplicação (o servidor)
const app = express();

// 3. Middleware que permite ao Express entender dados enviados no body
//    (necessário para funcionar o req.body nas rotas POST e PUT)
app.use(express.urlencoded({ extended: true }));

// 4. Array que simula nosso banco de dados de carros
//    Cada carro tem: nome, preço e marca. Já nasce com 6 modelos (mínimo pedido na atividade)
let carros = [
  { nome: "Fiesta",   preco: 35000, marca: "Ford"       }, // índice 0
  { nome: "Saveiro",  preco: 68000, marca: "Volkswagen" }, // índice 1
  { nome: "Onix",     preco: 72000, marca: "Chevrolet"  }, // índice 2
  { nome: "HB20",     preco: 65000, marca: "Hyundai"    }, // índice 3
  { nome: "Corolla",  preco: 130000, marca: "Toyota"    }, // índice 4
  { nome: "Civic",    preco: 140000, marca: "Honda"     }, // índice 5
];

// 5. Rota GET "/" -> lista todos os carros cadastrados
app.get("/", (req, res) => {
  // 5.1 Retorna o array inteiro em formato JSON
  return res.json(carros);
});

// 6. Rota GET "/cars/:id" -> busca um carro específico pelo índice
app.get("/cars/:id", (req, res) => {
  // 6.1 Pega o "id" (na verdade, o índice) que veio na URL
  let id = req.params.id;
  // 6.2 Retorna apenas o carro daquela posição do array
  return res.json(carros[id]);
});

// 7. Rota POST "/cars" -> cadastra um novo carro (CREATE)
app.post("/cars", (req, res) => {
  // 7.1 Pega os dados enviados no corpo da requisição
  let { nome, preco, marca } = req.body;
  // 7.2 Adiciona o novo carro no final do array
  carros.push({ nome, preco, marca });
  // 7.3 Retorna o carro recém-adicionado (última posição do array)
  return res.json(carros[carros.length - 1]);
});

// 8. Rota PUT "/cars/update/:id" -> atualiza um carro existente (UPDATE)
app.put("/cars/update/:id", (req, res) => {
  // 8.1 Pega o índice do carro que será atualizado
  let id = req.params.id;
  // 8.2 Pega os novos dados enviados no corpo da requisição
  let { nome, preco, marca } = req.body;
  // 8.3 Substitui o carro daquela posição pelos novos dados
  carros[id] = { nome, preco, marca };
  // 8.4 Retorna o carro já atualizado
  return res.json(carros[id]);
});

// 9. Rota DELETE "/cars/delete/:id" -> remove um carro (DELETE)
app.delete("/cars/delete/:id", (req, res) => {
  // 9.1 Pega o índice do carro a ser removido
  let id = req.params.id;
  // 9.2 Remove de fato o elemento do array (1 item, a partir da posição "id")
  carros.splice(id, 1);
  // 9.3 Retorna mensagem confirmando a exclusão
  return res.json({ message: "Carro deletado com sucesso" });
});

// 10. Liga o servidor na porta 3000
app.listen(3000, () => {
  // 10.1 Mensagem exibida no terminal assim que o servidor sobe
  console.log("Servidor iniciado na porta 3000");
});
