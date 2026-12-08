const Vacuna = require('../models/Vacuna');

const vacunaController = {
    // 1. Obtener todas las vacunas
    obtenerTodas: async (req, res) => {
        try {
            const vacunas = await Vacuna.obtenerTodas();
            res.status(200).json(vacunas);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las vacunas', error: error.message });
        }
    },

    // 2. Buscar una vacuna por su ID
    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const vacuna = await Vacuna.obtenerPorId(id);

            if (!vacuna) {
                return res.status(404).json({ mensaje: 'Vacuna no encontrada' });
            }

            res.status(200).json(vacuna);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar la vacuna', error: error.message });
        }
    },

    // 3. Registrar una nueva vacuna
    crear: async (req, res) => {
        try {
            const nuevoId = await Vacuna.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Vacuna registrada con éxito', 
                id_vacunas: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la vacuna', error: error.message });
        }
    },

    // 4. Actualizar una vacuna
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Vacuna.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Vacuna no encontrada para actualizar' });
            }

            res.status(200).json({ mensaje: 'Vacuna actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la vacuna', error: error.message });
        }
    },

    // 5. Eliminar una vacuna
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Vacuna.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Vacuna no encontrada para eliminar' });
            }

            res.status(200).json({ mensaje: 'Vacuna eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la vacuna', error: error.message });
        }
    }
};

module.exports = vacunaController;