import colecaoUf from '../dados/dados.js'; // importa a coleção de dados (o array das 27 UFs) que está no arquivo
                                            // dados/dados.js. Repare que agora é quem acessa os dados diretamente
                                            // é o servico.js, e não mais o index.js. O caminho começa com '../'
                                            // porque servico.js está dentro da pasta 'servicos', então precisamos
                                            // "subir" um nível para achar a pasta 'dados'.


// FUNÇÃO 1: retorna toda a coleção de UFs, sem filtro nenhum.
export const buscarUfs = () => {   // 'export' torna essa função disponível para ser importada em outros
                                    // arquivos (no nosso caso, o index.js vai importar ela).
  return colecaoUf;                // devolve o array inteiro, exatamente como está em dados.js.
};


// FUNÇÃO 2: busca por nome (a mesma lógica que já tínhamos na OT 13, só que agora

export const buscarUfsPorNome = (nomeUf) => {   // recebe o termo digitado pelo usuário (nomeUf) e devolve um
                                                 // NOVO array contendo apenas as UFs cujo nome bate com a busca.
  return colecaoUf.filter(uf =>
    // .filter() percorre TODO o array e mantém apenas os itens em que a função de teste
    // retornar true. Diferente do .find() (usado na busca por ID), que para no primeiro
    // resultado e devolve só 1 item, o .filter() sempre devolve um array (pode ter 0,
    // 1 ou vários itens).

    uf.nome.toLowerCase().includes(nomeUf.toLowerCase())
    // uf.nome.toLowerCase() -> converte o nome da UF para minúsculas.
    // nomeUf.toLowerCase() -> converte o termo buscado para minúsculas também.
    // Faz isso para a busca não ser "case sensitive": tanto faz o usuário
    // digitar "RIO", "Rio" ou "rio", o resultado será o mesmo.
    // .includes(...) -> verifica se a string uf.nome CONTÉM o trecho buscado
    // (não precisa ser um nome idêntico, só precisa "conter" o texto pesquisado).
  );
};


// FUNÇÃO 3: busca por ID 
export const buscarUfPorId = (id) => {   // recebe o id que veio da URL (ainda como texto, ou já convertido,
                                          // dependendo de quem chamar essa função).
  const idUF = parseInt(id);             // parseInt(...) garante que o valor vire número.
                                          // Se o valor não for um número (ex: "xyz"), parseInt retorna NaN.
                                          // OBS: a validação de "isNaN" fica no index.js, pois é uma regra
                                          // ligada à requisição HTTP (o que responder pro cliente), não à
                                          // lógica de busca em si.

  return colecaoUf.find(uf => uf.id === idUF);
  // .find() percorre o array colecaoUf e retorna o PRIMEIRO elemento cujo id seja
  // igual ao idUF pedido. Se não achar nenhuma UF com esse id, retorna undefined.
};
