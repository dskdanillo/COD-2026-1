// =============================================
// PROJETO 3 - Atividade sobre Rotas com Express.JS
// Cria 4 rotas: /, /sobre, /contato, /empresa
//
// COMO RODAR:
// 1. npm init -y
// 2. npm install express
// 3. node index.js
// 4. Teste cada rota no navegador:
//    http://localhost:3000/
//    http://localhost:3000/sobre
//    http://localhost:3000/contato
//    http://localhost:3000/empresa
// =============================================

const express = require('express');
const app = express();

// ---- Rota principal ----
app.get('/', (req, res) => {
    res.send('<h1 style="color: blue">CRIANDO UM SERVIDOR COM EXPRESS.JS</h1>');
});

// ---- Rota /sobre ----
app.get('/sobre', (req, res) => {
    res.send('<h1 style="color: blue">PÁGINA SOBRE</h1>');
});

// ---- Rota /contato ----
app.get('/contato', (req, res) => {
    res.send('<h1 style="color: blue">PÁGINA CONTATO</h1>');
});

// ---- Rota /empresa ----
app.get('/empresa', (req, res) => {
    res.send('<h1 style="color: blue">PÁGINA EMPRESA</h1>');
});

// Sobe o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000');
});
