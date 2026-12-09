const express = require('express');
const cors = require('cors');
require('dotenv').config();

const personaRoutes = require('./src/routes/personaRoutes');
const centroRoutes = require('./src/routes/centroRoutes');
const certSaludRoutes = require('./src/routes/certSaludRoutes');
const dosisRoutes = require('./src/routes/dosisRoutes');
const estadoRoutes = require('./src/routes/estadoRoutes');
const examenRoutes = require('./src/routes/examenRoutes');
const ministerioRoutes = require('./src/routes/ministerioRoutes');
const municipioRoutes = require('./src/routes/municipioRoutes');
const parroquiaRoutes = require('./src/routes/parroquiaRoutes');
const subregionRoutes = require('./src/routes/subregionRoutes');
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const vacunaRoutes = require('./src/routes/vacunaRoutes');
const solicitudRoutes = require('./src/routes/solicitudRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/personas', personaRoutes);
app.use('/api/centros', centroRoutes);
app.use('/api/certificados', certSaludRoutes);
app.use('/api/dosis', dosisRoutes);
app.use('/api/estados', estadoRoutes);
app.use('/api/examenes', examenRoutes);
app.use('/api/ministerio', ministerioRoutes);
app.use('/api/municipios', municipioRoutes);
app.use('/api/parroquias', parroquiaRoutes);
app.use('/api/subregiones', subregionRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/vacunas', vacunaRoutes);
app.use('/api/solicitudes', solicitudRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});