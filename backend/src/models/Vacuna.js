const db = require('../config/db');

class Vacuna {
    static async obtenerTodas() {
        const [rows] = await db.query('SELECT * FROM vacunas ORDER BY nombre ASC');
        return rows;
    }

    static async obtenerPorId(id_vacunas) {
        const [rows] = await db.query('SELECT * FROM vacunas WHERE id_vacunas = ?', [id_vacunas]);
        return rows[0];
    }

    static async crear({ nombre, tipo }) {
        const [result] = await db.query('INSERT INTO vacunas (nombre, tipo) VALUES (?, ?)', [nombre, tipo]);
        return result.insertId;
    }

    static async actualizar(id_vacunas, { nombre, tipo }) {
        const [result] = await db.query('UPDATE vacunas SET nombre = ?, tipo = ? WHERE id_vacunas = ?', [nombre, tipo, id_vacunas]);
        return result.affectedRows;
    }

    static async eliminar(id_vacunas) {
        const [result] = await db.query('DELETE FROM vacunas WHERE id_vacunas = ?', [id_vacunas]);
        return result.affectedRows;
    }
}

module.exports = Vacuna;