const express = require('express');
const router = express.Router();
const facturaRoutes = require('./facturaRoutes');
const reporteRoutes = require('./reporteRoutes');
const productoRoutes = require('./productoRoutes');
const rutaRoutes = require('./rutaRoutes');

router.use('/facturas', facturaRoutes);
router.use('/reportes', reporteRoutes);
router.use('/productos', productoRoutes);
router.use('/rutas', rutaRoutes);

module.exports = router;