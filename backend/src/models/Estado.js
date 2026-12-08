const db = require('../config/db');

class Estado {
    static async obtenerTodos() {
        const [rows] = await db.query('SELECT * FROM estado ORDER BY nombre ASC');
        return rows;
    }

    static async obtenerPorId(id_estado) {
        const [rows] = await db.query('SELECT * FROM estado WHERE id_estado = ?', [id_estado]);
        return rows[0];
    }

    static async crear({ nombre }) {
        const [result] = await db.query('INSERT INTO estado (nombre) VALUES (?)', [nombre]);
        return result.insertId;
    }

    static async actualizar(id_estado, { nombre }) {
        const [result] = await db.query('UPDATE estado SET nombre = ? WHERE id_estado = ?', [nombre, id_estado]);
        return result.affectedRows;
    }

    static async eliminar(id_estado) {
        const [result] = await db.query('DELETE FROM estado WHERE id_estado = ?', [id_estado]);
        return result.affectedRows;
    }
}

module.exports = Estado;