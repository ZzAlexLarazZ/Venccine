const db = require('../config/db');

class Subregion {
    static async obtenerTodas() {
        const sql = `
            SELECT s.*, c.nombre AS centro, min.destino AS origen_ministerio
            FROM subregion s
            INNER JOIN centro c ON s.id_centro = c.id_centro
            INNER JOIN ministerio min ON s.id_ministerio = min.id_ministerio`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async crear({ destino, cantidad, lote, vacuna, id_centro, id_ministerio }) {
        const sql = `
            INSERT INTO subregion (destino, cantidad, lote, vacuna, id_centro, id_ministerio)
            VALUES (?, ?, ?, ?, ?, ?)`;
        const [result] = await db.query(sql, [destino, cantidad || 1, lote, vacuna, id_centro, id_ministerio]);
        return result.insertId;
    }

    static async actualizar(id_subregion, { destino, cantidad, lote, vacuna, id_centro, id_ministerio }) {
        const sql = `
            UPDATE subregion SET 
                destino = ?, cantidad = ?, lote = ?, 
                vacuna = ?, id_centro = ?, id_ministerio = ?
            WHERE id_subregion = ?`;
        const [result] = await db.query(sql, [destino, cantidad, lote, vacuna, id_centro, id_ministerio, id_subregion]);
        return result.affectedRows;
    }

    static async eliminar(id_subregion) {
        const [result] = await db.query('DELETE FROM subregion WHERE id_subregion = ?', [id_subregion]);
        return result.affectedRows;
    }
}

module.exports = Subregion;