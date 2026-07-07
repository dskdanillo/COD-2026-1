import express from 'express'; //o framework que facilita criar servidores web e rotas em Node.js. 
                              // Sem ele, você teria que lidar com o módulo nativo http, que é bem mais trabalhoso.

import colecaoUf from './dados/dados.js';  // importa a coleção de dados (o array das 27 UFs) que está no arquivo 
                                          // dados/dados.js, e guarda ela na constante colecaoUf.

const app = express();      //Aqui a gente cria a aplicação Express. 
                            // Esse app é o objeto principal que vai controlar as rotas e o servidor.

// Rota 1: retorna a coleção completa de UFs
app.get('/ufs', (req, res) => {   //app.get(...) → cria uma rota do tipo GET (usada quando o cliente só quer buscar uma informação, sem alterar nada).
                                  //'/ufs' → é o endpoint (a URL) que ativa essa rota. Ou seja, sempre que alguém acessar
                                  //(req, res) => {...} → é a função executada quando a rota é chamada:
                                  //req (request) = representa a requisição que o cliente enviou.
                                  //res (response) = representa a resposta que o servidor vai devolver.

  res.json(colecaoUf)   // envia a colecaoUf (o array com as 27 UFs) como resposta, já formatada em JSON.
});

// Rota 2: retorna apenas uma UF específica, buscando pelo ID
app.get('/ufs/:iduf', (req, res) => {   //:iduf na rota cria um parâmetro dinâmico. Isso faz com que qualquer 
                                        // valor depois de /ufs/ (como /ufs/1, /ufs/24, /ufs/19) seja capturado automaticamente pelo 
                                        // Express e fique disponível dentro da rota com o nome iduf.
  const idUF = parseInt(req.params.iduf);    //req.params.iduf → é como a gente lê esse valor que veio na URL. 
                                            // Por exemplo, em /ufs/24, req.params.iduf será a string "24".

  const uf = colecaoUf.find(u => u.id === idUF);  //Em resumo: .find() é um método do JavaScript que percorre o array colecaoUf e 
                                                  // retorna o primeiro item cujo id seja igual ao idUF procurado. 
                                                  // Se nenhum item bater, ele retorna undefined.

  res.json(uf); //res.json(uf) → devolve esse elemento encontrado como resposta em JSON.
});

app.listen(8080, () => {
  console.log('Servidor iniciado na porta 8080');
});
