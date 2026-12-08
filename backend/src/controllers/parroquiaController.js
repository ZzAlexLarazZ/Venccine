const Parroquia = require('../models/Parroquia');

const parroquiaController = {
    // 1. Obtener todas las parroquias (incluye municipio y estado)
    obtenerTodas: async (req, res) => {
        try {
            const parroquias = await Parroquia.obtenerTodas();
            res.status(200).json(parroquias);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las parroquias', error: error.message });
        }
    },

    // 2. Obtener todas las parroquias de un municipio específico
    obtenerPorMunicipio: async (req, res) => {
        try {
            const { id_municipio } = req.params;
            const parroquias = await Parroquia.obtenerPorMunicipio(id_municipio);
            res.status(200).json(parroquias);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las parroquias del municipio', error: error.message });
        }
    },

    // 3. Registrar una nueva parroquia
    crear: async (req, res) => {
        try {
            const nuevoId = await Parroquia.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Parroquia registrada con éxito', 
                id_parroquia: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la parroquia', error: error.message });
        }
    },

    // 4. Actualizar una parroquia
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Parroquia.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Parroquia no encontrada para actualizar' });
            }

            res.status(200).json({ mensaje: 'Parroquia actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la parroquia', error: error.message });
        }
    },

    // 5. Eliminar una parroquia
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Parroquia.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Parroquia no encontrada para eliminar' });
            }

            res.status(200).json({ mensaje: 'Parroquia eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la parroquia', error: error.message });
        }
    }
};

module.exports = parroquiaController;