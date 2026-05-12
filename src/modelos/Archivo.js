const mongoose = require('mongoose');

const archivoSchema = new mongoose.Schema({
  nombre: String,
  ruta: String,
  tipo: String,
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Archivo', archivoSchema);
