const db = require('../config/db');

class Centro {
    static async obtenerTodos() {
        const sql = `
            SELECT c.*, p.nombre AS parroquia, m.nombre AS municipio, e.nombre AS estado
            FROM centro c
            INNER JOIN parroquia p ON c.id_parroquia = p.id_parroquia
            INNER JOIN municipio m ON p.id_municipio = m.id_municipio
            INNER JOIN estado e ON m.id_estado = e.id_estado`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorId(id_centro) {
        const [rows] = await db.query('SELECT * FROM centro WHERE id_centro = ?', [id_centro]);
        return rows[0];
    }

    static async crear(datos) {
        const sql = `
            INSERT INTO centro (nombre, rif, direccion, numero_emergencia, gerente, direccion_alt, anexo_ext, anexo_int, logo, id_parroquia)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const valores = [
            datos.nombre, datos.rif, datos.direccion, datos.numero_emergencia,
            datos.gerente, datos.direccion_alt, datos.anexo_ext, datos.anexo_int,
            datos.logo, datos.id_parroquia
        ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_centro, datos) {
        const sql = `
            UPDATE centro SET 
                nombre = ?, rif = ?, direccion = ?, numero_emergencia = ?, 
                gerente = ?, direccion_alt = ?, anexo_ext = ?, anexo_int = ?, 
                logo = ?, id_parroquia = ?
            WHERE id_centro = ?`;
        const valores = [
            datos.nombre, datos.rif, datos.direccion, datos.numero_emergencia,
            datos.gerente, datos.direccion_alt, datos.anexo_ext, datos.anexo_int,
            datos.logo, datos.id_parroquia, id_centro
        ];
        const [result] = await db.query(sql, valores);
        return result.affectedRows;
    }

    static async eliminar(id_centro) {
        const [result] = await db.query('DELETE FROM centro WHERE id_centro = ?', [id_centro]);
        return result.affectedRows;
    }
}

module.exports = Centro;