const Database = require('better-sqlite3');

const db = new Database('sistema_passagens.db');

//SQL para criar as tabelas 
db.exec(`
   CREATE TABLE companhia (
    id 	INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    anoFundacao INTEGER NOT NULL);

   CREATE TABLE trecho (
    id	INTEGER PRIMARY KEY AUTOINCREMENT,
    idCompanhia	INTEGER,
    origem	TEXT NOT NULL,
    destino	TEXT NOT NULL,
    valor	REAL NOT NULL,
    numeroPassagens	INTEGER NOT NULL,
    FOREIGN KEY (idCompanhia) REFERENCES Compainha(id));

    CREATE TABLE cupom (
     id	INTEGER PRIMARY KEY AUTOINCREMENT,
     idCompanhia INTEGER,
     codigo	TEXT NOT NULL,
     percentualDesconto	REAL NOT NULL,
     numeroCupons INTEGER,
     FOREIGN KEY (idCompanhia) REFERENCES Compainha(id)
     );
    

`);

module.exports = db;