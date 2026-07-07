// =============================================
// PROJETO 4 - Servidor embutido carregando index.html
// =============================================

var http = require("http");              // Importa o módulo HTTP do Node.js
var fs   = require("fs");                // Importa o módulo FS (File System), usado para trabalhar com arquivos

http.createServer(function(request, response) { // Cria um servidor web

    fs.readFile("index.html", function(erro, conteudo) { // Lê o arquivo index.html

        if (erro) {                   // Verifica se ocorreu algum erro na leitura do arquivo

            response.writeHead(500); // Envia o código HTTP 500 (erro interno do servidor)

            console.log(erro);       // Exibe o erro no terminal

            response.end();          // Finaliza a resposta

        } else {                     // Executa caso o arquivo tenha sido lido com sucesso

            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); // Informa que a resposta é uma página HTML

            response.write(conteudo); // Envia o conteúdo do arquivo index.html ao navegador

            response.end();           // Finaliza a resposta
        }
    });

}).listen(8081);                      // Faz o servidor escutar a porta 8081

console.log("Servidor rodando em http://localhost:8081"); // Exibe mensagem no terminal