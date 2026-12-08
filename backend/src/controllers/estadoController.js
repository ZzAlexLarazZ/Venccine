const Estado = require('../models/Estado');

const estadoController = {
    obtenerTodos: async (req, res) => {
        try {
            const estados = await Estado.obtenerTodos();
            res.status(200).json(estados);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los estados', error: error.message });
        }
    },

    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const estado = await Estado.obtenerPorId(id);

            if (!estado) {
                return res.status(404).json({ mensaje: 'Estado no encontrado' });
            }

            res.status(200).json(estado);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar el estado', error: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const nuevoId = await Estado.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Estado registrado con éxito', 
                id_estado: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar el estado', error: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Estado.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Estado no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Estado actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el estado', error: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Estado.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Estado no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Estado eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el estado', error: error.message });
        }
    }
};

module.exports = estadoController;