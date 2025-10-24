const { crearFactura } = require('../services/facturaService');
const { Factura, DetalleFactura, Producto, Ruta } = require('../models');

async function crearFacturaController(req, res) {
  try {
    const { fecha, ruta_id, items } = req.body;

    if (!fecha || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: 'Datos inválidos. Se requiere fecha y array de items'
      });
    }

    const factura = await crearFactura(fecha, ruta_id, items);

    res.status(201).json(factura);
  } catch (error) {
    console.error('Error al crear factura:', error);
    res.status(500).json({
      error: 'Error al crear factura',
      mensaje: error.message
    });
  }
}

async function obtenerFacturas(req, res) {
  try {
    const facturas = await Factura.findAll({
      include: [
        {
          model: Ruta,
          as: 'ruta',
          attributes: ['id', 'nombre']
        },
        {
          model: DetalleFactura,
          as: 'detalles',
          include: [
            {
              model: Producto,
              as: 'producto',
              attributes: ['nombre']
            }
          ]
        }
      ],
      order: [['fecha', 'DESC'], ['id', 'DESC']]
    });

    const facturasFormateadas = facturas.map(f => ({
      id: f.id,
      fecha: f.fecha,
      ruta: f.ruta ? f.ruta.nombre : 'Sin ruta',
      ruta_id: f.ruta_id,
      totalVentas: parseFloat(f.subtotal),
      totalComisiones: parseFloat(f.total_comisiones),
      totalCostos: parseFloat(f.total_costos),
      totalNeto: parseFloat(f.total_neto),
      items: f.detalles.map(d => ({
        producto: d.producto.nombre,
        cantidad: d.cantidad,
        precio_unitario: parseFloat(d.precio_unitario),
        subtotal: parseFloat(d.subtotal),
        comision: parseFloat(d.comision),
        costo: parseFloat(d.costo_total),
        neto: parseFloat(d.subtotal) - parseFloat(d.comision) - parseFloat(d.costo_total)
      }))
    }));

    res.json(facturasFormateadas);
  } catch (error) {
    console.error('Error al obtener facturas:', error);
    res.status(500).json({ error: 'Error al obtener facturas' });
  }
}

module.exports = {
  crearFacturaController,
  obtenerFacturas
};