const Solicitud = require('../models/Solicitud');

const solicitudController = {
    obtenerTodas: async (req, res) => {
        try {
            const lista = await Solicitud.obtenerTodas();
            res.status(200).json(lista);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener solicitudes', error: error.message });
        }
    },

    crear: async (req, res) => {
        try {
            const nuevoId = await Solicitud.crear(req.body);
            res.status(201).json({ mensaje: 'Solicitud registrada con éxito', id_solicitud: nuevoId });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la solicitud', error: error.message });
        }
    },

    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filas = await Solicitud.actualizar(id, req.body);
            if (filas === 0) return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            res.status(200).json({ mensaje: 'Solicitud actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la solicitud', error: error.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filas = await Solicitud.eliminar(id);
            if (filas === 0) return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            res.status(200).json({ mensaje: 'Solicitud eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la solicitud', error: error.message });
        }
    }
};

module.exports = solicitudController;