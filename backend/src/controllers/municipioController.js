const Municipio = require('../models/Municipio');

const municipioController = {
    // 1. Obtener todos los municipios (incluye el nombre del estado)
    obtenerTodos: async (req, res) => {
        try {
            const municipios = await Municipio.obtenerTodos();
            res.status(200).json(municipios);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los municipios', error: error.message });
        }
    },

    // 2. Obtener todos los municipios de un estado específico
    obtenerPorEstado: async (req, res) => {
        try {
            const { id_estado } = req.params;
            const municipios = await Municipio.obtenerPorEstado(id_estado);
            res.status(200).json(municipios);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los municipios del estado', error: error.message });
        }
    },

    // 3. Registrar un nuevo municipio
    crear: async (req, res) => {
        try {
            const nuevoId = await Municipio.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Municipio registrado con éxito', 
                id_municipio: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar el municipio', error: error.message });
        }
    },

    // 4. Actualizar un municipio
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Municipio.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Municipio no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Municipio actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el municipio', error: error.message });
        }
    },

    // 5. Eliminar un municipio
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Municipio.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Municipio no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Municipio eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el municipio', error: error.message });
        }
    }
};

module.exports = municipioController;