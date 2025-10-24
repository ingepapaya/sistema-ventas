const express = require('express');
const router = express.Router();
const { obtenerRutas } = require('../controllers/rutaController');

router.get('/', obtenerRutas);

module.exports = router;