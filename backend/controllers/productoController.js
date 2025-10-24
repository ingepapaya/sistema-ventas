const { Producto } = require('../models');

async function obtenerProductos(req, res) {
  try {
    const productos = await Producto.findAll({
      order: [['nombre', 'ASC']]
    });
    res.json(productos);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
}

module.exports = {
  obtenerProductos
};