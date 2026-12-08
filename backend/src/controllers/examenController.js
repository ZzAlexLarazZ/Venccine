const Examen = require('../models/Examen');

const examenController = {
    // 1. Obtener todos los exámenes (incluye el nombre del evaluador)
    obtenerTodos: async (req, res) => {
        try {
            const examenes = await Examen.obtenerTodos();
            res.status(200).json(examenes);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los exámenes', error: error.message });
        }
    },

    // 2. Buscar un examen por su ID
    obtenerPorId: async (req, res) => {
        try {
            const { id } = req.params;
            const examen = await Examen.obtenerPorId(id);

            if (!examen) {
                return res.status(404).json({ mensaje: 'Examen no encontrado' });
            }

            res.status(200).json(examen);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar el examen', error: error.message });
        }
    },

    // 3. Registrar un nuevo examen
    crear: async (req, res) => {
        try {
            const nuevoId = await Examen.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Examen registrado con éxito', 
                id_examen: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar el examen', error: error.message });
        }
    },

    // 4. Actualizar un examen
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Examen.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Examen no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Examen actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el examen', error: error.message });
        }
    },

    // 5. Eliminar un examen
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Examen.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Examen no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Examen eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el examen', error: error.message });
        }
    }
};

module.exports = examenController;