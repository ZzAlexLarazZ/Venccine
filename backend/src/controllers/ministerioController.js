const Ministerio = require('../models/Ministerio');

const ministerioController = {
    // 1. Obtener todos los registros del ministerio (incluye estado y vacuna)
    obtenerTodos: async (req, res) => {
        try {
            const registros = await Ministerio.obtenerTodos();
            res.status(200).json(registros);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los registros del ministerio', error: error.message });
        }
    },

    // 2. Registrar un nuevo envío/lote del ministerio
    crear: async (req, res) => {
        try {
            const nuevoId = await Ministerio.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Registro del ministerio creado con éxito', 
                id_ministerio: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al crear el registro del ministerio', error: error.message });
        }
    },

    // 3. Actualizar un registro del ministerio
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Ministerio.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Registro del ministerio no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Registro del ministerio actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el registro del ministerio', error: error.message });
        }
    },

    // 4. Eliminar un registro del ministerio
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Ministerio.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Registro del ministerio no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Registro del ministerio eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el registro del ministerio', error: error.message });
        }
    }
};

module.exports = ministerioController;