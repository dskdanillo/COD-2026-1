import express from 'express'; // o framework que facilita criar servidores web e rotas em Node.js.
                                // Sem ele, você teria que lidar com o módulo nativo http, que é bem mais trabalhoso.

import { buscarUfs, buscarUfsPorNome, buscarUfPorId } from './servicos/servico.js';
// só precisa saber QUAIS funções chamar. Toda a lógica (filtro por nome,
// busca por id, etc.) foi movida para o arquivo servico.js, na pasta 'servicos'.
// Isso é o conceito de "camada de serviço": o index.js vira só uma camada de
// apresentação/rotas, e quem manda na lógica é o servico.js.

const app = express(); // Aqui a gente cria a aplicação Express.
                        // Esse app é o objeto principal que vai controlar as rotas e o servidor.


// Rota 1: retorna a coleção completa de UFs (ou filtrada, se houver busca)
app.get('/ufs', (req, res) => {  // app.get(...) → cria uma rota do tipo GET (usada quando o cliente só quer buscar uma informação, sem alterar nada).
                                  // '/ufs' → é o endpoint (a URL) que ativa essa rota.
                                  // (req, res) => {...} → é a função executada quando a rota é chamada:
                                  // req (request) = representa a requisição que o cliente enviou.
                                  // res (response) = representa a resposta que o servidor vai devolver.

  const nomeUf = req.query.busca;
  // req.query armazena os parâmetros de busca (query params) enviados na URL depois do "?".
  // Exemplo: na URL http://localhost:8080/ufs?busca=rio, o valor "rio" fica disponível
  // em req.query.busca. Se o cliente não mandar nenhum "?busca=...", req.query.busca
  // será undefined.

  const resultado = nomeUf ? buscarUfsPorNome(nomeUf) : buscarUfs();
  // Isso é um operador ternário: condição ? valorSeVerdadeiro : valorSeFalso
  // Traduzindo: "se nomeUf tiver algum valor (ou seja, o cliente pediu uma busca),
  // chama a função buscarUfsPorNome do servico.js. Senão (não veio ?busca=), chama
  // a função buscarUfs do servico.js, que devolve a coleção inteira."
  // Note que o index.js não sabe mais COMO essas funções filtram ou buscam os dados —
  // ele só sabe QUE elas existem e o que cada uma devolve. Essa é a vantagem da
  // camada de serviço: index.js fica "burro" de propósito, só orquestrando as chamadas.

  if (resultado.length > 0) {
    // .length verifica quantos itens existem no array resultado.
    // Se for maior que 0, quer dizer que encontramos pelo menos 1 UF (na busca)
    // ou que a coleção completa não está vazia (quando não há busca).

    res.json(resultado);
    // envia o resultado (filtrado ou completo) como resposta, já formatado em JSON.

  } else {
    // se resultado.length for 0, significa que a busca não encontrou nenhuma UF
    // com o termo pesquisado.

    res.status(404).send({ "erro": "Nenhuma UF encontrada" });
    // res.status(404) define o código HTTP de "não encontrado".
    // .send({...}) envia um objeto JSON com a mensagem de erro correspondente.
  }
});

// Rota 2: retorna apenas uma UF específica, buscando pelo ID, com tratamento de erros
app.get('/ufs/:iduf', (req, res) => { // :iduf na rota cria um parâmetro dinâmico. Isso faz com que qualquer
                                       // valor depois de /ufs/ (como /ufs/1, /ufs/24, /ufs/99, /ufs/xyz) seja
                                       // capturado automaticamente pelo Express e fique disponível como iduf.

  const idUF = parseInt(req.params.iduf); // req.params.iduf → é como a gente lê o valor que veio na URL (sempre como texto).
                                          // parseInt(...) → converte esse texto para número.
                                          // Se o valor não for um número (ex: "xyz"), parseInt retorna NaN (Not a Number).

  let mensagemErro = ''; // variável que vai guardar a mensagem de erro, caso ocorra algum problema.
  let uf; // variável que vai guardar a UF encontrada (ou ficar undefined, se não encontrar).

  if (!(isNaN(idUF))) { // isNaN(idUF) verifica se idUF NÃO é um número válido.
                        // O "!" na frente inverte: essa condição só é true quando idUF É um número válido.
    uf = buscarUfPorId(idUF); // aqui está a mudança principal desta rota: ao invés de fazer o
                               // colecaoUf.find(...) direto aqui dentro (como era antes), agora o index.js
                               // só CHAMA a função buscarUfPorId, que mora no servico.js. Quem sabe
                               // COMO procurar a UF é a camada de serviço, não a rota.
    if (!uf) { // se a busca não encontrou nenhuma UF com esse ID...
      mensagemErro = 'UF não encontrada'; // define a mensagem de erro específica para esse cenário.
    }
  } else { // se idUF não é um número válido (ex: /ufs/xyz)...
    mensagemErro = 'Requisição inválida'; // define a mensagem de erro para parâmetro inválido.
  }

  if (uf) { // se a UF foi encontrada...
    res.json(uf); // devolve a UF encontrada, formatada em JSON.
  } else { // se não foi encontrada (por qualquer um dos dois motivos acima)...
    res.status(404).send({ "erro": mensagemErro }); // res.status(404) define o código HTTP de "não encontrado".
                                                     // .send({...}) envia um objeto JSON com a mensagem de erro correspondente.
  }
});

app.listen(8080, () => { // app.listen(8080, ...) coloca o servidor pra "escutar" (ficar ativo) na porta 8080.
  console.log('Servidor iniciado na porta 8080'); // esse log só roda uma vez, assim que o servidor sobe.
});


/*
Estrutura final de pastas (conforme a OT 14):

apiUF
├── dados
│   └── dados.js        -> coleção de dados (não muda, já existia)
├── servicos
│   └── servico.js       -> NOVO: lógica principal (filtros, buscas)
├── index.js             -> MUDOU: só cuida das rotas HTTP
├── package.json
└── package-lock.json


No package.json, dentro de "scripts", adicione:

"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1",
  "start": "node index.js",
  "dev": "nodemon index.js"
}


Para rodar:
npm run start   -> roda normal
npm run dev     -> roda com nodemon (reinicia sozinho a cada alteração, precisa instalar via npm)

Para testar:
curl http://localhost:8080/ufs
curl http://localhost:8080/ufs?busca=rio
curl http://localhost:8080/ufs/19
curl http://localhost:8080/ufs/999
*/
