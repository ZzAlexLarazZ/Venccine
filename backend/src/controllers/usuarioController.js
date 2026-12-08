const Usuario = require('../models/Usuario');

const usuarioController = {
    // 1. Obtener todos los usuarios
    obtenerTodos: async (req, res) => {
        try {
            const usuarios = await Usuario.obtenerTodos();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al obtener los usuarios', error: error.message });
        }
    },

    // 2. Buscar un usuario por su nombre de usuario (username)
    obtenerPorUsername: async (req, res) => {
        try {
            const { username } = req.params;
            const usuario = await Usuario.obtenerPorUsername(username);

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.status(200).json(usuario);
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al buscar el usuario', error: error.message });
        }
    },

    // 3. Registrar un nuevo usuario
    crear: async (req, res) => {
        try {
            const nuevoId = await Usuario.crear(req.body);
            res.status(201).json({ 
                mensaje: 'Usuario registrado con éxito', 
                id_usuario: nuevoId 
            });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al registrar el usuario', error: error.message });
        }
    },

    // 4. Actualizar un usuario
    actualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Usuario.actualizar(id, req.body);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado para actualizar' });
            }

            res.status(200).json({ mensaje: 'Usuario actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar el usuario', error: error.message });
        }
    },

    // 5. Eliminar un usuario
    eliminar: async (req, res) => {
        try {
            const { id } = req.params;
            const filasAfectadas = await Usuario.eliminar(id);

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado para eliminar' });
            }

            res.status(200).json({ mensaje: 'Usuario eliminado con éxito' });
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al eliminar el usuario', error: error.message });
        }
    }
};

module.exports = usuarioController;