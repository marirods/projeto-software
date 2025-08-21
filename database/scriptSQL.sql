create DATABASE db_cliente;
use db_cliente;
show databases;


select * from cliente;
create table cliente (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(100) NOT NULL,
email VARCHAR(20) NOT NULL,
telefone VARCHAR(10) NOT NULL



);