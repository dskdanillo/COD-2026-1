const express = require('express'); // framework que facilita a criação do servidor e das rotas.
const path = require('path'); // módulo nativo do Node usado para montar caminhos de pastas/arquivos
                              // de forma segura, independente do sistema operacional (Windows, Linux, Mac).
var bodyParser = require('body-parser'); // middleware que lê o corpo (body) das requisições POST
                                          // e transforma o conteúdo em um objeto JS acessível em req.body.
                                          // Sem ele, req.body viria undefined.

const app = express(); // cria a aplicação Express, o objeto principal que controla rotas e servidor.

app.engine('html', require('ejs').renderFile);
// diz ao Express: "toda vez que eu mandar renderizar um arquivo .html, use o motor do EJS pra
// interpretar esse arquivo". É isso que permite usar a sintaxe <%= %> e <% %> dentro do .html.

app.set('view engine', 'html');
// define qual é a "extensão padrão" de views da aplicação. Como configuramos acima que .html
// é lido pelo EJS, a partir daqui o Express entende arquivos .html como se fossem templates.

app.use('/public', express.static(path.join(__dirname, 'public')));
// express.static(...) serve arquivos estáticos (CSS, imagens, JS do cliente) direto da pasta indicada.
// path.join(__dirname, 'public') monta o caminho absoluto até a pasta 'public' do projeto.
// Com isso, tudo que estiver dentro de /public fica acessível pela URL /public/... (ex: /public/style.css).

app.set('views', path.join(__dirname, '/views'));
// informa ao Express onde procurar os arquivos de view (templates) quando chamarmos res.render(...).
// Aqui apontamos para a pasta 'views' do projeto.

app.use(bodyParser.json()); // habilita o Express a entender corpos de requisição no formato JSON.
app.use(bodyParser.urlencoded({ // habilita o Express a entender corpos de requisição no formato
  extended: true               // application/x-www-form-urlencoded, que é o formato padrão enviado
}));                            // por formulários HTML comuns (como o nosso <form method="post">).


let tasks = ['Passear com o dog', 'Ir ao mercado', 'Comprar pão'];
// array em memória que guarda as tarefas da TodoList. Como não estamos usando banco de dados,
// essa lista some (volta ao estado inicial) toda vez que o servidor é reiniciado.


// Rota 1: exibe a página inicial com a listagem de tarefas
app.get('/', (req, res) => {   // rota GET para a raiz do site ("/").
  res.render('index', { taskList: tasks });
  // res.render(nomeDaView, dadosParaAView) → renderiza o arquivo views/index.html, passando o
  // array 'tasks' com o nome 'taskList'. Dentro do index.html, o EJS vai conseguir acessar
  // esse array através da variável taskList (ex: <%= taskList[i] %>).
});


// Rota 2: adiciona uma nova tarefa na lista
app.post('/', (req, res) => {   // rota POST para "/", ativada quando o formulário é enviado.
  tasks.push(req.body.task);
  // req.body.task → pega o valor digitado no campo do formulário cujo atributo name="task".
  // .push(...) → adiciona esse valor no final do array 'tasks'.
  // É essencial que o "name" do input no HTML seja exatamente "task", senão req.body.task
  // viria undefined.

  res.render('index', { taskList: tasks });
  // depois de adicionar, renderiza a página de novo, já com a lista atualizada (incluindo a
  // tarefa recém adicionada).
});


// Rota 3: remove uma tarefa da lista, pelo índice (posição) dela no array
//
// BUG que existia aqui antes (OT 15): depois de deletar, a rota chamava res.render(...)
// em vez de redirecionar. Isso significa que a URL do navegador continuava sendo
// "/deletar/2", por exemplo. Se o usuário desse F5 (recarregar) nessa página, o navegador
// reenviava o MESMO GET /deletar/2 de novo, tentando deletar a posição 2 outra vez — o que
// causava um "delete infinito" e, quando o array ficava menor que o id pedido, quebrava
// a tela com erro (porque tasks[2] não existia mais).
app.get('/deletar/:id', (req, res) => {   // :id é um parâmetro dinâmico na URL. Ex: /deletar/2
                                          // captura "2" (como texto) e disponibiliza em req.params.id.

  const id = parseInt(req.params.id);
  // parseInt(...) converte o id (que sempre vem como string da URL) para número, pra
  // conseguirmos comparar e usar corretamente com o array.

  if (id >= 0 && id < tasks.length) {
    // CORREÇÃO 1: validação de limites. Só tenta remover se o id for um índice que
    // realmente existe no array (maior ou igual a 0 e menor que o tamanho da lista).
    // Isso evita erro caso alguém acesse uma URL de delete "antiga"/inválida
    // (ex: /deletar/99 quando só existem 3 tarefas).

    tasks.splice(id, 1);
    // CORREÇÃO 2: trocado o .filter() por .splice(id, 1), que é mais direto para remover
    // exatamente 1 item a partir da posição "id". splice() modifica o array original no
    // lugar (diferente do filter, que cria um array novo), removendo o item da posição id.
  }

  res.redirect('/');
  // CORREÇÃO 3 (a principal): em vez de res.render(...), agora usado res.redirect('/').
  // Isso manda o NAVEGADOR fazer um novo GET para a rota '/'. Com isso, a URL na barra de
  // endereços volta a ser "localhost:5000/" (e não mais "/deletar/2"). Se o usuário der F5
  // depois, ele só recarrega a listagem normal — não tenta deletar de novo. É esse
  // redirecionamento que elimina o "delete infinito".
});


app.listen(5000, () => {   // sobe o servidor na porta 5000.
  console.log('Servidor rodando em http://localhost:5000');
});


/*res.render(...) → o servidor monta o HTML e devolve ele como resposta direta pra URL 
que foi chamada. Então se você clicou num link pra /deletar/2, o servidor responde esse 
HTML "como se fosse o conteúdo de /deletar/2". O navegador não tem motivo pra mudar a URL 
na barra de endereço — ele só está mostrando o que o servidor mandou pra aquela página. A 
URL trava em /deletar/2.

res.redirect('/') → o servidor não manda o HTML pronto. Ele manda uma resposta especial 
(código HTTP 302) dizendo pro navegador: "vai fazer um novo pedido, dessa vez pra /". O 
navegador obedece e faz uma segunda requisição automática, agora pra rota /. É só nessa 
segunda requisição que o app.get('/', ...) roda e devolve o HTML da lista. E como essa 
segunda requisição foi pra /, é isso que aparece na barra de endereço.*/