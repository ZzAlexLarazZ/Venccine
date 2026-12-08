const Subregion = require('../models/Subregion');

const subregionController = {
    // 1. Obtener todas las subregiones (incluye centro y origen del ministerio)
    obtenerTodas: async (req, res) => {
        try {
            const subregiones = await Subregion.obtenerTodas();
            res.status(200).json(subregiones);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las subregiones', error: error.message });
        }
    },

    // 2. Registrar una nueva distribución de subregión
    crear: async (req, res) => {
        try {
            const nuevoId = await Subregion.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Subregión registrada con éxito', 
                id_subregion: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la subregión', error: error.message });
        }
    },

    // 3. Actualizar una subregión
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Subregion.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Subregión no encontrada para actualizar' });
            }

            res.status(200).json({ mensaje: 'Subregión actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la subregión', error: error.message });
        }
    },

    // 4. Eliminar una subregión
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Subregion.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Subregión no encontrada para eliminar' });
            }

            res.status(200).json({ mensaje: 'Subregión eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la subregión', error: error.message });
        }
    }
};

module.exports = subregionController;