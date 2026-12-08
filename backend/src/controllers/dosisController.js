const Dosis = require('../models/Dosis');

const dosisController = {
    // 1. Obtener todas las dosis aplicadas
    obtenerTodas: async (req, res) => {
        try {
            const dosis = await Dosis.obtenerTodas();
            res.status(200).json(dosis);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las dosis', error: error.message });
        }
    },

    // 2. Obtener el historial de dosis de una persona por su ID
    obtenerPorPersona: async (req, res) => {
        try {
            const { id_persona } = req.params;
            const dosis = await Dosis.obtenerPorPersona(id_persona);
            res.status(200).json(dosis);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las dosis de la persona', error: error.message });
        }
    },

    // 3. Registrar una nueva dosis aplicada
    crear: async (req, res) => {
        try {
            const nuevoId = await Dosis.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Dosis registrada con éxito', 
                id_dosis: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la dosis', error: error.message });
        }
    },

    // 4. Actualizar una dosis
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Dosis.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Dosis no encontrada para actualizar' });
            }

            res.status(200).json({ mensaje: 'Dosis actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la dosis', error: error.message });
        }
    },

    // 5. Eliminar una dosis
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Dosis.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Dosis no encontrada para eliminar' });
            }

            res.status(200).json({ mensaje: 'Dosis eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la dosis', error: error.message });
        }
    }
};

module.exports = dosisController;