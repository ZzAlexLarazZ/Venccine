const db = require('../config/db');

class Usuario {
    static async obtenerTodos() {
        const [rows] = await db.query('SELECT * FROM usuarios');
        return rows;
    }

    static async obtenerPorUsername(username) {
        const [rows] = await db.query('SELECT * FROM usuarios WHERE username = ?', [username]);
        return rows[0];
    }

    static async crear({ username, nombre_completo, email, rol }) {
        const sql = 'INSERT INTO usuarios (username, nombre_completo, email, rol) VALUES (?, ?, ?, ?)';
        const [result] = await db.query(sql, [username, nombre_completo, email, rol || 'evaluador']);
        return result.insertId;
    }

    static async actualizar(id_usuario, { username, nombre_completo, email, rol }) {
        const sql = 'UPDATE usuarios SET username = ?, nombre_completo = ?, email = ?, rol = ? WHERE id_usuario = ?';
        const [result] = await db.query(sql, [username, nombre_completo, email, rol, id_usuario]);
        return result.affectedRows;
    }

    static async eliminar(id_usuario) {
        const [result] = await db.query('DELETE FROM usuarios WHERE id_usuario = ?', [id_usuario]);
        return result.affectedRows;
    }
}

module.exports = Usuario;