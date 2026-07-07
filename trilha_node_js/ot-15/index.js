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


// Rota 2: ADICIONA>>>>>>>> uma nova tarefa na lista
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
app.get('/deletar/:id', (req, res) => {   // :id é um parâmetro dinâmico na URL. Ex: /deletar/2
                                          // captura "2" e disponibiliza em req.params.id.

  tasks = tasks.filter(function (val, index) {
    // .filter() percorre o array e mantém apenas os itens em que a função de teste retorna true.
    // O segundo argumento da função de callback (index) é a posição do item no array — é
    // exatamente isso que usamos para decidir o que remover.

    if (index != req.params.id) {
      // se a posição atual (index) for DIFERENTE do id que veio na URL, mantém o item...
      return val;
    }
    // ...se for igual (ou seja, é o item que o usuário clicou para deletar), a função não
    // retorna nada aqui, o que equivale a 'undefined' (falso), e o item é removido do
    // novo array.
  });

  res.render('index', { taskList: tasks });
  // renderiza a página novamente, já com a lista sem o item deletado.
});


app.listen(5000, () => {   // sobe o servidor na porta 5000.
  console.log('Servidor rodando em http://localhost:5000');
});
