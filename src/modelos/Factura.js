const mongoose = require('mongoose');

const FacturaSchema = new mongoose.Schema({
  cedula: String,
  fechaEmision: Date,
  consumo: {
    promedio: Number,
    actual: Number,
    historial: [{ mes: String, valor: Number }]
  },
  facturacion: [{
    codigo: String,
    descripcion: String,
    precio: Number,
    descuento: Number,
    total: Number
  }],
  totalFactura: Number
});

module.exports = mongoose.model('Factura', FacturaSchema);
