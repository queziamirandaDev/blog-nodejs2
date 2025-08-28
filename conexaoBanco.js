// conexaoBanco.js
const mysql = require('mysql');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',           // ajuste se for diferente
  password: '',           // sua senha
  database: 'blog',       // <<< AQUI: banco correto
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
