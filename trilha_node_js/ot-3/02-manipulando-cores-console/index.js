// =============================================
// PROJETO 2 - Cores no Console.log
// Usando a biblioteca cli-color para estilizar o terminal
//
// ANTES DE RODAR:
// 1. npm init -y
// 2. npm install cli-color
// 3. node index.js
// =============================================

// Chamamos a biblioteca cli-color com require()
var clc = require("cli-color");

// ---- Atalhos de estilo para tipos de mensagem ----
var error  = clc.red.bold;    // Vermelho + negrito  → representa Erros
var warn   = clc.yellow;      // Amarelo             → representa Avisos (Warning)
var notice = clc.blue;        // Azul                → representa Notificações (Notice)

// ---- Mensagem com cor de fundo personalizada ----
// xterm(202) = laranja | bgXterm(236) = fundo cinza escuro
var msg = clc.xterm(202).bgXterm(236);
console.log(msg("Orange text on dark gray background"));

// ---- Mensagens coloridas simples ----
console.log(clc.green("Mensagem verde;"));
console.log(clc.red("Mensagem red;"));
console.log(clc.blue("Mensagem blue;"));
console.log(clc.yellow("Mensagem yellow;"));

// ---- Estilos misturados (nested) ----
// Texto vermelho com azul no meio e vermelho no fim
console.log(clc.red("red " + clc.blue("blue") + " red"));

// Texto vermelho + texto normal + texto azul
console.log(clc.red("red") + " plain " + clc.blue("blue"));

// ---- Combinando múltiplos estilos ----
// Sublinhado + vermelho + fundo branco
console.log(clc.red.bgWhite.underline("Underlined red text on white background."));

// Texto simples em vermelho
console.log(clc.red("Text in red"));

// ---- Usando os atalhos de Error / Warning / Notice ----
console.log(error("Error!"));
console.log(warn("Warning"));
console.log(notice("Notice"));

// ---- Tabela formatada com colunas ----

process.stdout.write(                          // Escreve o conteúdo diretamente no terminal sem adicionar quebra de linha automática
    clc.columns([                              // Organiza os dados em colunas alinhadas automaticamente

        [                                      // Início da primeira linha da tabela (cabeçalho)
            clc.bold("First Name"),     // Exibe o texto "First Name" em negrito
            clc.bold("Last Name"),      // Exibe o texto "Last Name" em negrito
            clc.bold("Age")             // Exibe o texto "Age" em negrito
        ],                              // Fim da linha de cabeçalho

        ["John", "Doe", 34],    // Primeira linha de dados: nome John, sobrenome Doe e idade 34

        ["Martha", "Smith", 20],  // Segunda linha de dados: nome Martha, sobrenome Smith e idade 20

        ["Jan", "Kowalski", 30]    // Terceira linha de dados: nome Jan, sobrenome Kowalski e idade 30

    ])               // Finaliza a criação da tabela formatada
);           // Envia a tabela formatada para ser exibida no terminal