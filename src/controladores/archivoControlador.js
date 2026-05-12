const fs = require('fs');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const Archivo = require('../modelos/Archivo');
const Factura = require('../modelos/Factura');

function parseFactura(texto) {
    // Cedula
    const cedulaMatch = texto.match(/C[EÉ]DU[A-Z]?\s*[:\s]+(\d{10})/i);

    // Consumo actual (ej. "Consumo 13 m3")
    const consumoMatch = texto.match(/Consumo[:\s]+(\d+)\s*m[³3]/i);

    // Promedio (ej. "Promedio 15 m3")
    const promedioMatch = texto.match(/Promedio[:\s]+(\d+)\s*m[³3]/i);

    // Historial de consumo mensual (ej. "Junio 9 Julio 11 Agosto 21 ...")
    const historialMatches = [...texto.matchAll(/([A-Za-z]+)\s+(\d+)\s*m[³3]/g)];
    const historial = historialMatches.map(m => ({
        mes: m[1],
        valor: parseInt(m[2])
    }));

    // Facturación (ej. "AG01 Agua Potable P.U. 4.03 DES. 2.02 TOTAL 2.01")
    const facturacionMatches = [...texto.matchAll(/A[G|M]0[0-9]\s+([A-Za-z]+)\s+(\d+)\s+(\d+)\s+(\d+)/g)];
    const facturacion = facturacionMatches.map(m => ({
        codigo: m[1],
        descripcion: m[2].trim(),
        precio: parseFloat(m[3].replace(',', '.')),
        descuento: parseFloat(m[4].replace(',', '.')),
        total: parseFloat(m[5].replace(',', '.'))
    }));

    // Total factura
    const totalMatch = texto.match(/VALOR TOTAL FACTURA.*?([\d.,]+)/);

    return {
        cedula: cedulaMatch ? cedulaMatch[1] : null,
        consumoActual: consumoMatch ? parseInt(consumoMatch[1]) : null,
        consumoPromedio: promedioMatch ? parseInt(promedioMatch[1]) : null,
        historial,
        facturacion,
        totalFactura: totalMatch ? parseFloat(totalMatch[1].replace(',', '.')) : null
    };
}

exports.subirArchivo = async (req, res) => {
  console.log('Archivo recibido:', req.file);
  try {
    const nuevoArchivo = new Archivo({
      nombre: req.file.originalname,
      ruta: req.file.path,
      tipo: req.file.mimetype
    });
    await nuevoArchivo.save();

    let texto = '';
    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdfParse(dataBuffer);
      texto = data.text;
    } else if (req.file.mimetype.startsWith('image/')) {
      const resultado = await Tesseract.recognize(req.file.path, 'spa');
      texto = resultado.data.text;
    }

    const datos = parseFactura(texto);
    console.log('Datos parseados:', datos);

    const nuevaFactura = new Factura({
      cedula: datos.cedula,
      fechaEmision: new Date(),
      consumo: {
        promedio: datos.consumoPromedio,
        actual: datos.consumoActual,
        historial: datos.historial
      },
      facturacion: datos.facturacion,
      totalFactura: datos.totalFactura
    });

    await nuevaFactura.save();

    res.json({ archivo: nuevoArchivo, factura: nuevaFactura });
  } catch (error) {
    console.error("Error al procesar archivo:", error);
    res.status(500).json({ error: error.message });
  }
};

