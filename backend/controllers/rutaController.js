const { Ruta } = require('../models');

async function obtenerRutas(req, res) {
  try {
    const rutas = await Ruta.findAll({
      order: [['nombre', 'ASC']]
    });
    res.json(rutas);
  } catch (error) {
    console.error('Error al obtener rutas:', error);
    res.status(500).json({ error: 'Error al obtener rutas' });
  }
}

module.exports = {
  obtenerRutas
};