const express = require('express');
const path = require('path');
const conexao = require('./conexaoBanco'); // pool do mysql2
const bodyParser = require('body-parser');

const app = express();

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ===== ROTAS =====

// Home simples
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Home' });
});

// Form de criação
app.get('/blog/criar', (req, res) => {
  res.render('criar', { titulo: 'Criar novo blog', msg: null });
});

// Recebe o POST do formulário
app.post('/blog/criar', (req, res) => {
  const { titulodoblog, textocurtodoblog, conteudodoblog } = req.body;

  // Debug (veja no terminal se está chegando):
  console.log('POST /blog/criar body =', req.body);

  if (!titulodoblog || !textocurtodoblog || !conteudodoblog) {
    return res
      .status(400)
      .render('criar', { titulo: 'Criar novo blog', msg: 'Preencha todos os campos.' });
  }

  const sql =
    'INSERT INTO novoBlog (titulodoblog, textocurtodoblog, conteudodoblog) VALUES (?, ?, ?)';

  conexao.query(sql, [titulodoblog, textocurtodoblog, conteudodoblog], (error, result) => {
    if (error) {
      console.error('Erro INSERT:', error);
      return res
        .status(500)
        .render('criar', { titulo: 'Criar novo blog', msg: 'Erro ao salvar no banco.' });
    }
    // Sucesso: redireciona para listagem
    res.redirect('/novoBlog');
  });
});

// Listagem
app.get('/novoBlog', (req, res) => {
  const sql = 'SELECT * FROM novoBlog ORDER BY titulodoblog DESC';
  conexao.query(sql, (error, rows) => {
    if (error) {
      console.error('Erro SELECT:', error);
      return res.status(500).render('404', { titulo: 'Erro' });
    }
    res.render('index', { titulo: 'Posts', novoBlog: rows });
  });
});

app.get('/sobre', (req, res) => {
  console.log('GET /sobre');
  res.render('sobre', { titulo: 'Sobre' });
});


// 404 por último
app.use((req, res) => {
  res.status(404).render('404', { titulo: '404' });
});

// Start
app.listen(3002, () => console.log('Servidor em http://localhost:3002'));
