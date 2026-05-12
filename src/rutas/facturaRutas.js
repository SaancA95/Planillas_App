const express = require('express');
const router = express.Router();
const facturaController = require('../controladores/facturaControlador');

router.post('/', facturaController.crearFactura);
router.get('/', facturaController.obtenerFacturas);

module.exports = router;
