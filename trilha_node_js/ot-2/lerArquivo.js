
var fs = require('fs');
/*Importa o módulo fs para manipular arquivos. */

// PASSO 1: Criar o arquivo "novo.txt" com o texto inicial

fs.appendFile('novo.txt', 'Olá NodeJS! SENAI', function (err) {    /*Cria o arquivo novo.txt (se não existir) e adiciona o texto.*/
  if (err) throw err;                                             /*Verifica se ocorreu algum erro.*/                                 
  console.log(' PASSO 1: Arquivo "novo.txt" criado com sucesso!'); /*Exibe uma mensagem de sucesso no terminal..*/

  

  //PASSO 2: Atualizar o arquivo adicionando " UNISENAI 2023" 

  fs.appendFile('novo.txt', ' UNISENAI 2023', function (err) {  /*Cria o arquivo novo.txt (se não existir) e adiciona o texto.*/
    if (err) throw err;                                         /*Verifica se ocorreu algum erro.*/   
    console.log(' PASSO 2: Arquivo atualizado! Conteúdo agora: "Olá NodeJS! SENAI UNISENAI 2023"'); /*Exibe uma mensagem de sucesso no terminal..*/

  
    // PASSO 3: Renomear o arquivo para "ArquivoNovoRenomeado.txt"

    fs.rename('novo.txt', 'ArquivoNovoRenomeado.txt', function (err) {  /*Renomeia o arquivo.*/
      if (err) throw err;                                                /*Verifica se ocorreu algum erro.*/  
      console.log(' PASSO 3: Arquivo renomeado para "ArquivoNovoRenomeado.txt"!'); /*Exibe uma mensagem de sucesso no terminal..*/

    
      // PASSO 4: Deletar o arquivo renomeado
      
      fs.unlink('ArquivoNovoRenomeado.txt', function (err) {  /*Exclui o arquivo renomeado.*/
        if (err) throw err;                                      /*Verifica se ocorreu algum erro.*/
        console.log(' PASSO 4: Arquivo "ArquivoNovoRenomeado.txt" deletado!'); /*Exibe uma mensagem de sucesso no terminal..*/



    // PASSO 5: Criar um novo arquivo para deixar na pasta (para correção)

        fs.writeFile('ArquivoFinal.txt', 'Olá NodeJS! SENAI UNISENAI 2023', function (err) { /*Cria o arquivo final com o conteúdo completo.*/ 
          if (err) throw err;
          console.log(' PASSO 5: Arquivo "ArquivoFinal.txt" criado e pronto para correção!');
          console.log('\n Todas as etapas concluídas com sucesso!');
        });
      });
    });
  });
});