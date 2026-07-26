const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// =========================
// MIDDLEWARES
// =========================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mostrar todas las peticiones en consola
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`, req.body);
  next();
});

// =========================
// CONEXIÓN A MYSQL
// =========================

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'escuela_db',
  port: 3306
});

db.connect((error) => {
  if (error) {
    console.error('Error al conectar con MySQL:', error.message);
    return;
  }

  console.log('Conectado correctamente a MySQL');
});

// =========================
// RUTA DE PRUEBA
// =========================

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servidor funcionando correctamente'
  });
});

// =========================
// CONSULTAR USUARIOS
// =========================

app.get('/usuarios', (req, res) => {
  const sql = 'SELECT * FROM usuarios';

  db.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(resultados);
  });
});

// =========================
// REGISTRAR USUARIO
// =========================

app.post('/usuarios', (req, res) => {
  const {
    nombre,
    apellido,
    materia,
    semestre,
    matricula,
    password,
    rol
  } = req.body;

  if (!nombre || !apellido || !matricula || !password || !rol) {
    return res.status(400).json({
      error: 'Faltan datos obligatorios'
    });
  }

  const verificarSql = `
    SELECT matricula
    FROM usuarios
    WHERE matricula = ?
  `;

  db.query(verificarSql, [matricula], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    if (resultados.length > 0) {
      return res.status(409).json({
        error: 'La matrícula ya está registrada'
      });
    }

    const insertarSql = `
      INSERT INTO usuarios
      (
        nombre,
        apellido,
        materia,
        semestre,
        matricula,
        password,
        rol
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      insertarSql,
      [
        nombre,
        apellido,
        materia || null,
        semestre || null,
        matricula,
        password,
        rol
      ],
      (error, resultado) => {
        if (error) {
          return res.status(500).json({
            error: error.message
          });
        }

        res.status(201).json({
          mensaje: 'Usuario registrado correctamente',
          id: resultado.insertId
        });
      }
    );
  });
});

// =========================
// INICIAR SESIÓN
// =========================

app.post('/login', (req, res) => {
  const { matricula, password } = req.body;

  if (!matricula || !password) {
    return res.status(400).json({
      error: 'Matrícula y contraseña son obligatorias'
    });
  }

  const sql = `
    SELECT
      id,
      nombre,
      apellido,
      materia,
      semestre,
      matricula,
      rol
    FROM usuarios
    WHERE matricula = ?
      AND password = ?
  `;

  db.query(sql, [matricula, password], (error, resultados) => {
    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    if (resultados.length === 0) {
      return res.status(401).json({
        error: 'Credenciales incorrectas'
      });
    }

    res.json({
      mensaje: 'Inicio de sesión correcto',
      user: resultados[0]
    });
  });
});


// ========================================
// TEMAS
// ========================================

// Obtener todos los temas
app.get('/temas', (req, res) => {

    db.query(
        'SELECT * FROM temas ORDER BY categoria, nombre',
        (error, resultados) => {

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json(resultados);

        }
    );

});


// Agregar tema
app.post('/temas', (req, res) => {

    const {
        categoria,
        nombre,
        palabras_clave,
        definicion,
        codigo,
        explicacion
    } = req.body;

    const sql = `
        INSERT INTO temas
        (
            categoria,
            nombre,
            palabras_clave,
            definicion,
            codigo,
            explicacion
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            categoria,
            nombre,
            palabras_clave,
            definicion,
            codigo,
            explicacion
        ],
        (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json({
                mensaje: 'Tema agregado correctamente'
            });

        }
    );

});


// Eliminar tema
app.delete('/temas/:id', (req, res) => {

    db.query(
        'DELETE FROM temas WHERE id = ?',
        [req.params.id],
        (error) => {

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json({
                mensaje: 'Tema eliminado'
            });

        }
    );

});


app.get('/temas', (req, res) => {
  db.query(
    'SELECT * FROM temas ORDER BY categoria, nombre',
    (error, resultados) => {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      res.json(resultados);
    }
  );
});



// =========================
// INICIAR SERVIDOR
// =========================

app.listen(3000, () => {
  console.log('Servidor disponible en http://localhost:3000');
});
