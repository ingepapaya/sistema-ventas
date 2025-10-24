const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();
// Asegurarse de que PORT sea un número para evitar concatenaciones de string al incrementar
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'Sistema de Ventas API - CEO Panel' });
});

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    console.log('✓ Conexión a base de datos establecida');

    await sequelize.sync({ alter: false });
    console.log('✓ Modelos sincronizados');

    // Crear el servidor HTTP y manejar errores de forma explícita
    const http = require('http');

    // Función para intentar iniciar el servidor en un puerto, con reintentos automáticos si está en uso
    function startServer(port, attemptsLeft = 5) {
      const server = http.createServer(app);

      server.on('error', err => {
        if (err && err.code === 'EADDRINUSE') {
          if (attemptsLeft > 0) {
            console.warn(`Advertencia: puerto ${port} en uso. Intentando puerto ${port + 1}... (${attemptsLeft - 1} intentos restantes)`);
            setTimeout(() => startServer(port + 1, attemptsLeft - 1), 300);
            return;
          }
          console.error(`Error: el puerto ${port} ya está en uso y no quedan intentos. Cierra la otra instancia o establece PORT en el .env.`);
          process.exit(1);
        }
        console.error('Error del servidor HTTP:', err);
        process.exit(1);
      });

      server.listen(port, () => {
        console.log(`✓ Servidor corriendo en http://localhost:${port}`);
        console.log(`✓ API disponible en http://localhost:${port}/api`);
      });
    }

    startServer(PORT);
  } catch (error) {
    console.error('Error al iniciar servidor:', error);
    process.exit(1);
  }
}

iniciarServidor();