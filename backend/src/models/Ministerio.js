const db = require('../config/db');

class Ministerio {
    static async obtenerTodos() {
        const sql = `
            SELECT min.*, e.nombre AS estado, v.nombre AS nombre_vacuna
            FROM ministerio min
            INNER JOIN estado e ON min.id_estado = e.id_estado
            INNER JOIN vacunas v ON min.id_vacunas = v.id_vacunas`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async crear(datos) {
        const sql = `
            INSERT INTO ministerio (destino, fecha, lote, vacuna, cantidad, id_estado, id_vacunas, id_dosis)
            VALUES (?, COALESCE(?, CURRENT_DATE), ?, ?, ?, ?, ?, ?)`;
        const valores = [
            datos.destino, datos.fecha, datos.lote, datos.vacuna,
            datos.cantidad || 1, datos.id_estado, datos.id_vacunas, datos.id_dosis
        ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_ministerio, datos) {
        const sql = `
            UPDATE ministerio SET 
                destino = ?, fecha = ?, lote = ?, vacuna = ?, 
                cantidad = ?, id_estado = ?, id_vacunas = ?, id_dosis = ?
            WHERE id_ministerio = ?`;
        const valores = [
            datos.destino, datos.fecha, datos.lote, datos.vacuna,
            datos.cantidad, datos.id_estado, datos.id_vacunas, datos.id_dosis, id_ministerio
        ];
        const [result] = await db.query(sql, valores);
        return result.affectedRows;
    }

    static async eliminar(id_ministerio) {
        const [result] = await db.query('DELETE FROM ministerio WHERE id_ministerio = ?', [id_ministerio]);
        return result.affectedRows;
    }
}

module.exports = Ministerio;