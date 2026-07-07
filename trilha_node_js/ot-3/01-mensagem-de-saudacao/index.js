//Projeto 1 (só esse arquivo, sem npm)


/* PROJETO 1 - Mensagem de Saudação,  Exibe uma saudação de acordo com a hora atual*/


let data = new Date();              // Cria um objeto Date contendo a data e hora atual do sistema

let hora = data.getHours();         // Obtém a hora atual (valor entre 0 e 23)
let min = data.getMinutes();        // Obtém os minutos atuais (valor entre 0 e 59)

let saudacao;                       // Declara a variável que armazenará a saudação

if (hora <= 11) {                   // Verifica se a hora é menor ou igual a 11
    saudacao = "Bom dia!";          // Define a saudação como "Bom dia!"
} else if (hora <= 17) {            // Caso contrário, verifica se a hora é menor ou igual a 17
    saudacao = "Boa tarde!";        // Define a saudação como "Boa tarde!"
} else {                            // Se nenhuma das condições anteriores for verdadeira
    saudacao = "Boa noite!";        // Define a saudação como "Boa noite!"
}

console.log("Olá! " + saudacao);    // Exibe a saudação no console

console.log(                        // Exibe o horário atual no console
    "Agora são " + hora +           // Concatena a hora atual à mensagem
    " horas e " + min +             // Concatena os minutos atuais
    " minutos."
);


