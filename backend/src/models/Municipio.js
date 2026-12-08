const db = require('../config/db');

class Municipio {
    static async obtenerTodos() {
        const sql = `
            SELECT m.*, e.nombre AS estado 
            FROM municipio m
            INNER JOIN estado e ON m.id_estado = e.id_estado
            ORDER BY e.nombre, m.nombre ASC`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorEstado(id_estado) {
        const [rows] = await db.query('SELECT * FROM municipio WHERE id_estado = ? ORDER BY nombre ASC', [id_estado]);
        return rows;
    }

    static async crear({ nombre, id_estado }) {
        const [result] = await db.query('INSERT INTO municipio (nombre, id_estado) VALUES (?, ?)', [nombre, id_estado]);
        return result.insertId;
    }

    static async actualizar(id_municipio, { nombre, id_estado }) {
        const [result] = await db.query('UPDATE municipio SET nombre = ?, id_estado = ? WHERE id_municipio = ?', [nombre, id_estado, id_municipio]);
        return result.affectedRows;
    }

    static async eliminar(id_municipio) {
        const [result] = await db.query('DELETE FROM municipio WHERE id_municipio = ?', [id_municipio]);
        return result.affectedRows;
    }
}

module.exports = Municipio;