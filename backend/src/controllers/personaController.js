const Persona = require('../models/Persona');

const personaController = {
    // 1. Obtener todas las personas
    obtenerTodas: async (req, res) => {
        try {
            const personas = await Persona.obtenerTodas();
            res.status(200).json(personas);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener las personas', error: error.message });
        }
    },

    // 2. Buscar una persona por su cédula
    obtenerPorCedula: async (req, res) => {
        try {
            const { cedula } = req.params;
            const persona = await Persona.obtenerPorCedula(cedula);

            if (!persona) {
                return res.status(404).json({ mensaje: 'Persona no encontrada' });
            }

            res.status(200).json(persona);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar la persona', error: error.message });
        }
    },

    // 3. Registrar una nueva persona
    crear: async (req, res) => {
        try {
            const nuevoId = await Persona.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Persona registrada con éxito', 
                id_persona: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar la persona', error: error.message });
        }
    },

    // 4. Actualizar los datos de una persona
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Persona.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Persona no encontrada para actualizar' });
            }

            res.status(200).json({ mensaje: 'Persona actualizada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la persona', error: error.message });
        }
    },

    // 5. Eliminar una persona
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Persona.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Persona no encontrada para eliminar' });
            }

            res.status(200).json({ mensaje: 'Persona eliminada con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar la persona', error: error.message });
        }
    }
};

module.exports = personaController;