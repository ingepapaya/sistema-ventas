const { generarReporteRutas } = require('../services/reporteService');

async function obtenerReporteRutas(req, res) {
  try {
    const { fecha_inicio, fecha_fin } = req.query;

    if (!fecha_inicio || !fecha_fin) {
      return res.status(400).json({
        error: 'Se requieren fecha_inicio y fecha_fin'
      });
    }

    const reporte = await generarReporteRutas(fecha_inicio, fecha_fin);

    res.json({
      periodo: {
        inicio: fecha_inicio,
        fin: fecha_fin
      },
      rutas: reporte
    });
  } catch (error) {
    console.error('Error al generar reporte:', error);
    res.status(500).json({
      error: 'Error al generar reporte',
      mensaje: error.message
    });
  }
}

module.exports = {
  obtenerReporteRutas
};