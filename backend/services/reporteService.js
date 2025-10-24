const { Factura, Ruta, GastoRuta, sequelize } = require('../models');
const { Op } = require('sequelize');

async function generarReporteRutas(fechaInicio, fechaFin) {
  const rutas = await Ruta.findAll({
    attributes: [
      'id',
      'nombre',
      [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('facturas.total_neto')), 0), 'total_ventas'],
      [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('gastos.monto')), 0), 'total_gastos']
    ],
    include: [
      {
        model: Factura,
        as: 'facturas',
        attributes: [],
        where: {
          fecha: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        },
        required: false
      },
      {
        model: GastoRuta,
        as: 'gastos',
        attributes: [],
        where: {
          fecha: {
            [Op.between]: [fechaInicio, fechaFin]
          }
        },
        required: false
      }
    ],
    group: ['Ruta.id', 'Ruta.nombre'],
    raw: true
  });

  const reporte = rutas.map(ruta => ({
    ruta_id: ruta.id,
    ruta: ruta.nombre,
    ventas: parseFloat(ruta.total_ventas),
    gastos: parseFloat(ruta.total_gastos),
    neto: parseFloat(ruta.total_ventas) - parseFloat(ruta.total_gastos)
  }));

  reporte.sort((a, b) => b.ventas - a.ventas);

  return reporte;
}

module.exports = {
  generarReporteRutas
};