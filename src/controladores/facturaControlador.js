const Factura = require('../modelos/Factura');

exports.crearFactura = async (req, res) => {
  try {
    const factura = new Factura(req.body);
    await factura.save();
    res.status(201).json(factura);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.obtenerFacturas = async (req, res) => {
  const facturas = await Factura.find();
  res.json(facturas);
};
