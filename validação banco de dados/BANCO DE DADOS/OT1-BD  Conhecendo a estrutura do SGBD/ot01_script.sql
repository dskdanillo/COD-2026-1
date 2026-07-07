

CREATE DATABASE IF NOT EXISTS mercado; -- DDL: Criação do banco de dados mercado


USE mercado;      -- Seleciona o banco para uso

-- DDL: Criação da tabela categoria
CREATE TABLE IF NOT EXISTS categoria (
    idcategoria INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    descricao   VARCHAR(45)
);

-- DML: Populando a tabela categoria (INSERT)
INSERT INTO categoria VALUES (1, 'Higiene pessoal');
INSERT INTO categoria VALUES (2, 'Limpeza');
INSERT INTO categoria VALUES (3, 'Cama, mesa e banho');
INSERT INTO categoria VALUES (4, 'Frios');
INSERT INTO categoria VALUES (5, 'Bazar');

-- DQL: Lendo todos os registros da tabela (SELECT)
SELECT * FROM categoria;

-- DML: Atualizando um registro (UPDATE)
UPDATE categoria
SET descricao = 'Higiene Pessoal'
WHERE idcategoria = 1;

-- DML: Deletando um registro (DELETE) - descomente para testar
-- DELETE FROM categoria WHERE idcategoria = 5;

-- DQL: Verificando resultado final da tabela mercado
SELECT * FROM categoria;


----------------------------------------------------------------

-- PARTE 2: PRÁTICA SIMULADA - AGENDA VIRTUAL


-- DDL: Criação do banco de dados da agenda
CREATE DATABASE IF NOT EXISTS agenda;

-- Seleciona o banco para uso
USE agenda;

-- DDL: Criação da tabela de eventos
CREATE TABLE IF NOT EXISTS tabela_agenda (
    id_agenda   INT          NOT NULL PRIMARY KEY AUTO_INCREMENT,
    Nome_evento VARCHAR(100) NOT NULL,
    Data_evento DATE         NOT NULL,
    Descricao   TEXT,
    estatus     VARCHAR(20)  NOT NULL DEFAULT 'À Realizar'
);

-- DML: Populando a tabela com os eventos solicitados
INSERT INTO tabela_agenda (id_agenda, Nome_evento, Data_evento, Descricao, estatus) VALUES
(1, 'Inicio do Ano Letivo', '2023-02-07',
 'O início do ano letivo para os estudantes do Ensino Fundamental e Educação de Jovens e Adultos (EJA) matriculados na rede municipal de ensino será no dia 7 de fevereiro.',
 'Realizado'),

(2, 'Paixão de Cristo', '2023-04-07',
 'A Paixão de Jesus Cristo é um dos ciclos da Sua vida, o último.',
 'À Realizar'),

(3, 'Tiradentes', '2023-04-21',
 'A data do dia 21 de abril relembra o dia da morte de Joaquim José da Silva Xavier.',
 'À Realizar'),

(4, 'Dia do Trabalho', '2023-05-01',
 'Data foi criada em lembrança a trabalhadores estadunidenses mortos durante manifestação pela redução de jornada.',
 'À Realizar'),

(5, 'Corpus Christi', '2023-06-08',
 'Corpus Christi é uma data comemorativa que faz parte do calendário católico em homenagem ao sacramento da eucaristia.',
 'À Realizar');

-- DQL: Consultando todos os eventos cadastrados
SELECT * FROM tabela_agenda;

-- DQL: Consulta filtrada - apenas eventos "À Realizar"
SELECT id_agenda, Nome_evento, Data_evento, estatus
FROM tabela_agenda
WHERE estatus = 'À Realizar'
ORDER BY Data_evento ASC;

-- DML: UPDATE - marcando "Paixão de Cristo" como Realizado
UPDATE tabela_agenda
SET estatus = 'Realizado'
WHERE id_agenda = 2;

-- DML: DELETE - removendo um evento pelo ID (descomente para testar)
-- DELETE FROM tabela_agenda WHERE id_agenda = 5;

-- DQL: Verificando resultado final
SELECT * FROM tabela_agenda;




