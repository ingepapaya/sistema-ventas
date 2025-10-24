const express = require('express');
const router = express.Router();
const { obtenerReporteRutas } = require('../controllers/reporteController');

router.get('/rutas', obtenerReporteRutas);

module.exports = router;