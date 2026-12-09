-- Mercado da Maré — base de dados das encomendas
-- No XAMPP: abrir http://localhost/phpmyadmin → separador "Importar" → escolher este ficheiro.

-- O ficheiro está em UTF-8: dizer isso ao MySQL para os acentos não se estragarem
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS mercado_mare CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mercado_mare;

-- Produtos que se podem encomendar online.
-- O preço oficial está AQUI: o servidor nunca confia no preço que vem do navegador.
CREATE TABLE IF NOT EXISTS produtos (
  id       VARCHAR(30)  PRIMARY KEY,          -- igual ao "id" em app.js (ex.: "sardinha")
  nome     VARCHAR(80)  NOT NULL,
  preco    DECIMAL(6,2) NOT NULL,             -- euros por unidade ou por kg
  unidade  ENUM('kg','un') NOT NULL,
  passo    DECIMAL(3,1) NOT NULL DEFAULT 1    -- 0.5 = vende-se de meio em meio quilo
);

CREATE TABLE IF NOT EXISTS encomendas (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nome       VARCHAR(80)  NOT NULL,
  telemovel  CHAR(9)      NOT NULL,
  horario    VARCHAR(60)  NOT NULL,
  total      DECIMAL(8,2) NOT NULL,
  estado     ENUM('nova','pronta','levantada') NOT NULL DEFAULT 'nova',
  criada_em  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS encomenda_itens (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  encomenda_id  INT NOT NULL,
  produto_id    VARCHAR(30) NOT NULL,
  quantidade    DECIMAL(5,1) NOT NULL,
  preco_unit    DECIMAL(6,2) NOT NULL,        -- preço no momento da encomenda
  FOREIGN KEY (encomenda_id) REFERENCES encomendas(id) ON DELETE CASCADE,
  FOREIGN KEY (produto_id)   REFERENCES produtos(id)
);

INSERT INTO produtos (id, nome, preco, unidade, passo) VALUES
  ('sardinha', 'Sardinha',              8.90, 'kg', 0.5),
  ('carapau',  'Carapau',               6.50, 'kg', 0.5),
  ('laranja',  'Laranja do Algarve',    1.80, 'kg', 1),
  ('tomate',   'Tomate coração-de-boi', 2.90, 'kg', 0.5),
  ('pao',      'Pão de forno a lenha',  2.20, 'un', 1),
  ('queijo',   'Queijo de Azeitão',     9.50, 'un', 1),
  ('chourico', 'Chouriço caseiro',      4.80, 'un', 1),
  ('flores',   'Ramo da época',         7.00, 'un', 1)
ON DUPLICATE KEY UPDATE nome = VALUES(nome), preco = VALUES(preco), unidade = VALUES(unidade), passo = VALUES(passo);
