// =============================================
// PROJETO 4 - Landing Page com Express.JS
// Servidor que serve um arquivo index.html com W3CSS
//
// COMO RODAR:
// 1. npm init -y
// 2. npm install express
// 3. npm start   (ou: node server.js)
// 4. Abra: http://localhost:3000
// =============================================

const http    = require('http');     // Módulo HTTP nativo do Node
const express = require('express');  // Framework Express
const path    = require('path');     // Módulo nativo para caminhos de arquivos

const app = express();

// Habilita leitura de JSON nas requisições
app.use(express.json());

// express.static('express') → serve os arquivos da pasta 'express' como estáticos
// Isso significa que o navegador pode acessar CSS, JS e imagens dessa pasta diretamente
app.use(express.static('express'));

// Rota principal: quando acessar '/', envia o arquivo index.html
// __dirname → caminho absoluto da pasta onde este arquivo server.js está
// path.join() → une o caminho da pasta com o nome do arquivo
app.use('/', (req, res) => {
    res.sendFile(path.join(__dirname + '/index.html'));
});

// Cria o servidor HTTP usando o Express como handler
const server = http.createServer(app);
const port = 3000;

server.listen(port);
console.debug('Server inicializado na porta ' + port);
