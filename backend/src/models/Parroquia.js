const db = require('../config/db');

class Parroquia {
    static async obtenerTodas() {
        const sql = `
            SELECT p.*, m.nombre AS municipio, e.nombre AS estado
            FROM parroquia p
            INNER JOIN municipio m ON p.id_municipio = m.id_municipio
            INNER JOIN estado e ON m.id_estado = e.id_estado`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorMunicipio(id_municipio) {
        const [rows] = await db.query('SELECT * FROM parroquia WHERE id_municipio = ? ORDER BY nombre ASC', [id_municipio]);
        return rows;
    }

    static async crear({ nombre, id_municipio }) {
        const [result] = await db.query('INSERT INTO parroquia (nombre, id_municipio) VALUES (?, ?)', [nombre, id_municipio]);
        return result.insertId;
    }

    static async actualizar(id_parroquia, { nombre, id_municipio }) {
        const [result] = await db.query('UPDATE parroquia SET nombre = ?, id_municipio = ? WHERE id_parroquia = ?', [nombre, id_municipio, id_parroquia]);
        return result.affectedRows;
    }

    static async eliminar(id_parroquia) {
        const [result] = await db.query('DELETE FROM parroquia WHERE id_parroquia = ?', [id_parroquia]);
        return result.affectedRows;
    }
}

module.exports = Parroquia;