const CertSalud = require('../models/CertSalud');

const certSaludController = {
    // 1. Obtener todos los certificados de salud
    obtenerTodos: async (req, res) => {
        try {
            const certificados = await CertSalud.obtenerTodos();
            res.status(200).json(certificados);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los certificados de salud', error: error.message });
        }
    },

    // 2. Buscar un certificado por su código único (ej: CERT-VEN-2026-000101)
    obtenerPorCodigo: async (req, res) => {
        try {
            const { codigo } = req.params;
            const certificado = await CertSalud.obtenerPorCodigo(codigo);

            if (!certificado) {
                return res.status(404).json({ mensaje: 'Certificado de salud no encontrado' });
            }

            res.status(200).json(certificado);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar el certificado de salud', error: error.message });
        }
    },

    // 3. Emitir/registrar un nuevo certificado de salud
    crear: async (req, res) => {
        try {
            const nuevoId = await CertSalud.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Certificado de salud emitido con éxito', 
                id: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al emitir el certificado de salud', error: error.message });
        }
    },

    // 4. Actualizar un certificado de salud
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await CertSalud.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Certificado de salud no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Certificado de salud actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el certificado de salud', error: error.message });
        }
    },

    // 5. Eliminar un certificado de salud
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await CertSalud.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Certificado de salud no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Certificado de salud eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el certificado de salud', error: error.message });
        }
    }
};

module.exports = certSaludController;