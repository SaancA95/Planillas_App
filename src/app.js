const express = require('express');
const cors = require('cors');
const conectarDB = require('./configuracion/db');
const facturaRoutes = require('./rutas/facturaRutas');
const subirRutas = require('./rutas/subirRutas');

const app = express();
conectarDB();

app.use(cors());
app.use(express.json());
app.use('/cargas', express.static('cargas')); 

app.use('/api/facturas', facturaRoutes);
app.use('/api', subirRutas);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
