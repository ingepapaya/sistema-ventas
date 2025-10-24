const express = require('express');
const router = express.Router();
const { crearFacturaController, obtenerFacturas } = require('../controllers/facturaController');

router.post('/', crearFacturaController);
router.get('/', obtenerFacturas);

module.exports = router;