// =============================================
// PROJETO 3 - Servidor web simples com Node.js
// =============================================

var http = require("http");                  // Importa o módulo HTTP

http.createServer(function(request, response) { // Cria o servidor

    response.writeHead(200, {                // Envia o cabeçalho HTTP
        "Content-Type": "text/plain; charset=utf-8"
    });

    response.write("Primeiros passos com Node.JS"); // Envia o texto

    response.end();                          // Finaliza a resposta

}).listen(8081);                             // Define a porta do servidor

console.log("Servidor rodando em http://localhost:8081"); // Exibe mensagem no terminal

/*Explicação dos comandos
require("http"): carrega o módulo HTTP nativo do Node.js.
http.createServer(): cria um servidor web.
function(request, response): função executada sempre que alguém acessa o servidor.
request: contém as informações enviadas pelo navegador.
response: objeto usado para enviar a resposta ao navegador.
response.writeHead(): envia o cabeçalho HTTP da resposta.
200: código HTTP que significa "requisição realizada com sucesso".
Content-Type: informa ao navegador o tipo de conteúdo enviado.
text/plain: indica que o conteúdo é texto simples.
charset=utf-8: permite exibir caracteres especiais e acentos corretamente.
response.write(): escreve o conteúdo que aparecerá no navegador.
response.end(): encerra a resposta do servidor.
.listen(8081): faz o servidor escutar a porta 8081.
console.log(): exibe uma mensagem no terminal.*/