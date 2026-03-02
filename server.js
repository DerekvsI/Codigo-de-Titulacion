const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT
});

// Ruta Login: Valida credenciales contra la base de datos
app.post('/login', (req, res) => {
  const { matricula, password } = req.body;
  const sql = 'SELECT * FROM usuarios WHERE matricula = ? AND password = ?';
  db.query(sql, [matricula, password], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) res.json({ success: true, user: results[0] });
    else res.status(401).json({ success: false, message: 'Usuario no encontrado' });
  });
});

// Ruta Registro: Inserta en la base de datos
app.post('/usuarios', (req, res) => {
  const { nombre, apellido, matricula, password, rol, materia, semestre } = req.body;
  const sql = 'INSERT INTO usuarios (nombre, apellido, matricula, password, rol, materia, semestre) VALUES (?,?,?,?,?,?,?)';
  db.query(sql, [nombre, apellido, matricula, password, rol, materia || null, semestre || null], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ success: true });
  });
});

// Ruta Obtener Usuarios
app.get('/usuarios', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(results);
  });
});

// Ruta Eliminar
app.delete('/usuarios/:matricula', (req, res) => {
  db.query('DELETE FROM usuarios WHERE matricula = ?', [req.params.matricula], (err) => {
    if (err) res.status(500).json({ error: err.message });
    else res.send('Eliminado');
  });
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));