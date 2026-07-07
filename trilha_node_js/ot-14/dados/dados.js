// dados.js
// Aqui fica apenas a COLEÇÃO DE DADOS da aplicação: um array de objetos, onde cada
// objeto representa uma Unidade Federativa (UF) do Brasil, com id, sigla (uf) e nome.
// Esse arquivo não tem nenhuma lógica, nenhuma função — só os dados "crus".
// Quem vai ler, filtrar e manipular esses dados é a camada de serviço (servico.js).

const colecaoUf = [
  { id: 1, uf: 'AC', nome: 'Acre' },
  { id: 2, uf: 'AL', nome: 'Alagoas' },
  { id: 3, uf: 'AM', nome: 'Amazonas' },
  { id: 4, uf: 'AP', nome: 'Amapá' },
  { id: 5, uf: 'BA', nome: 'Bahia' },
  { id: 6, uf: 'CE', nome: 'Ceará' },
  { id: 7, uf: 'DF', nome: 'Distrito Federal' },
  { id: 8, uf: 'ES', nome: 'Espírito Santo' },
  { id: 9, uf: 'GO', nome: 'Goiás' },
  { id: 10, uf: 'MA', nome: 'Maranhão' },
  { id: 11, uf: 'MG', nome: 'Minas Gerais' },
  { id: 12, uf: 'MS', nome: 'Mato Grosso do Sul' },
  { id: 13, uf: 'MT', nome: 'Mato Grosso' },
  { id: 14, uf: 'PA', nome: 'Pará' },
  { id: 15, uf: 'PB', nome: 'Paraíba' },
  { id: 16, uf: 'PE', nome: 'Pernambuco' },
  { id: 17, uf: 'PI', nome: 'Piauí' },
  { id: 18, uf: 'PR', nome: 'Paraná' },
  { id: 19, uf: 'RJ', nome: 'Rio de Janeiro' },
  { id: 20, uf: 'RN', nome: 'Rio Grande do Norte' },
  { id: 21, uf: 'RO', nome: 'Rondônia' },
  { id: 22, uf: 'RR', nome: 'Roraima' },
  { id: 23, uf: 'RS', nome: 'Rio Grande do Sul' },
  { id: 24, uf: 'SC', nome: 'Santa Catarina' },
  { id: 25, uf: 'SE', nome: 'Sergipe' },
  { id: 26, uf: 'SP', nome: 'São Paulo' },
  { id: 27, uf: 'TO', nome: 'Tocantins' },
];

export default colecaoUf; // exporta o array como "export default", que é o tipo de export usado
                           // quando o arquivo só tem UMA coisa principal para exportar.
                           // É por isso que, ao importar, usamos "import colecaoUf from '...'"
                           // (sem chaves {}), diferente das funções do servico.js, que usam
                           // "export const" e por isso são importadas com chaves { }.
