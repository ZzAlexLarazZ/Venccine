const Centro = require('../models/Centro');

const centroController = {
    // 1. Obtener todos los centros (incluye parroquia, municipio y estado)
    obtenerTodos: async (req, res) => {
        try {
            const centros = await Centro.obtenerTodos();
            res.status(200).json(centros);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los centros', error: error.message });
        }
    },

    // 2. Buscar un centro por su ID
    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const centro = await Centro.obtenerPorId(id);

            if (!centro) {
                return res.status(404).json({ mensaje: 'Centro no encontrado' });
            }

            res.status(200).json(centro);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar el centro', error: error.message });
        }
    },

    // 3. Registrar un nuevo centro
    crear: async (req, res) => {
        try {
            const nuevoId = await Centro.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Centro registrado con éxito', 
                id_centro: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar el centro', error: error.message });
        }
    },

    // 4. Actualizar los datos de un centro
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Centro.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Centro no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Centro actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el centro', error: error.message });
        }
    },

    // 5. Eliminar un centro
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Centro.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Centro no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Centro eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el centro', error: error.message });
        }
    }
};

module.exports = centroController;