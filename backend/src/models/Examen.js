const db = require('../config/db');

class Examen {
    static async obtenerTodos() {
        const sql = `
            SELECT ex.*, u.nombre_completo AS evaluador
            FROM examenes ex
            INNER JOIN usuarios u ON ex.id_usuario = u.id_usuario`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorId(id_examen) {
        const [rows] = await db.query('SELECT * FROM examenes WHERE id_examen = ?', [id_examen]);
        return rows[0];
    }

    static async crear(datos) {
        const sql = `
            INSERT INTO examenes (
                id_usuario, infecciones_respiratorias, lesiones_corporales, 
                hematomas_visibles, organos_afectados, presencia_ets, 
                fracturas, dopaje, celulas_cancerigenas
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const valores = [
            datos.id_usuario, datos.infecciones_respiratorias, datos.lesiones_corporales,
            datos.hematomas_visibles, datos.organos_afectados, datos.presencia_ets || 0,
            datos.fracturas, datos.dopaje || 0, datos.celulas_cancerigenas || 0
        ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_examen, datos) {
        const sql = `
            UPDATE examenes SET 
                id_usuario = ?, infecciones_respiratorias = ?, lesiones_corporales = ?, 
                hematomas_visibles = ?, organos_afectados = ?, presencia_ets = ?, 
                fracturas = ?, dopaje = ?, celulas_cancerigenas = ?
            WHERE id_examen = ?`;
        const valores = [
            datos.id_usuario, datos.infecciones_respiratorias, datos.lesiones_corporales,
            datos.hematomas_visibles, datos.organos_afectados, datos.presencia_ets,
            datos.fracturas, datos.dopaje, datos.celulas_cancerigenas, id_examen
        ];
        const [result] = await db.query(sql, valores);
        return result.affectedRows;
    }

    static async eliminar(id_examen) {
        const [result] = await db.query('DELETE FROM examenes WHERE id_examen = ?', [id_examen]);
        return result.affectedRows;
    }
}

module.exports = Examen;