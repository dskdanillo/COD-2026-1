

USE mercado;

CREATE TABLE produto (
  idproduto   INT           NOT NULL AUTO_INCREMENT,
  descricao   VARCHAR(100)  NOT NULL,
  preco       DECIMAL(10,2) NOT NULL,
  idcategoria INT           NOT NULL,
  PRIMARY KEY (idproduto),
  FOREIGN KEY (idcategoria) REFERENCES categoria(idcategoria)
);


-- Populando a tabela produto


INSERT INTO produto (descricao, preco, idcategoria) VALUES
('Escova dental',   7.70,   1),   -- Higiene pessoal
('Creme dental',    4.09,   1),   -- Higiene pessoal
('Iogurte',         7.01,   4),   -- Frios
('Lencol 180 fios', 120.67, 3),   -- Cama, mesa e banho
('Desinfetante',    9.85,   2);   -- Limpeza


-- Verificando os dados inseridos


SELECT 
  p.idproduto,
  p.descricao,
  p.preco,
  c.descricao AS categoria
FROM produto p                                /*Indica de qual tabela os dados serão buscados.*/
INNER JOIN categoria c ON p.idcategoria = c.idcategoria /*Faz a junção entre duas tabelas.*/
ORDER BY p.idproduto;
 
 
 
 
  /*SELECT → escolhe quais colunas serão exibidas.
p.idproduto → mostra o código do produto.
p.descricao → mostra o nome do produto.
p.preco → mostra o preço.
c.descricao AS categoria → mostra o nome da categoria e renomeia a coluna para categoria.
FROM produto p → busca os dados da tabela produto.
INNER JOIN categoria c → junta a tabela categoria.
ON p.idcategoria = c.idcategoria → relaciona cada produto à sua categoria.
ORDER BY p.idproduto → ordena o resultado pelo ID do produto em ordem crescente.*/