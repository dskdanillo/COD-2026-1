// =============================================
// PROJETO 2 - Criando servidor HTTP com Express.JS
//
// COMO RODAR:
// 1. npm init -y
// 2. npm install express
// 3. node index.js
// 4. Abra: http://localhost:3000
// =============================================

// Importa o Express usando padrão CommonJS (require)
const express = require('express');

// Cria a instância do servidor Express
const app = express();

// Define a rota principal '/'
// app.get(rota, callback) → quando o usuário acessar '/', executa a função
// req = request (o que o navegador enviou)
// res = response (o que vamos devolver)
app.get('/', (req, res) => {
    res.send('<h1 style="color: blue">CRIANDO UM SERVIDOR COM EXPRESS.JS</h1>');
});

// Sobe o servidor na porta 3000
// A arrow function exibe uma mensagem no terminal quando o servidor iniciar
app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000');
});
