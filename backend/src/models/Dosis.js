const db = require('../config/db');

class Dosis {
    static async obtenerTodas() {
        const sql = `
            SELECT d.*, p.cedula, p.primer_nombre, p.primer_apellido, 
                   v.nombre AS nombre_vacuna, c.nombre AS nombre_centro
            FROM dosis d
            INNER JOIN personas p ON d.id_persona = p.id_persona
            INNER JOIN vacunas v ON d.id_vacunas = v.id_vacunas
            INNER JOIN centro c ON d.id_centro = c.id_centro`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorPersona(id_persona) {
        const sql = `
            SELECT d.*, v.nombre AS nombre_vacuna, c.nombre AS nombre_centro
            FROM dosis d
            INNER JOIN vacunas v ON d.id_vacunas = v.id_vacunas
            INNER JOIN centro c ON d.id_centro = c.id_centro
            WHERE d.id_persona = ? ORDER BY d.fecha DESC`;
        const [rows] = await db.query(sql, [id_persona]);
        return rows;
    }

    static async crear(datos) {
      const sql = `
          INSERT INTO dosis (id_persona, id_vacunas, numero_dosis, vacuna_aplicada, lote, fecha, id_centro, responsable, observaciones)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
      const valores = [
          datos.id_persona, datos.id_vacunas, datos.numero_dosis || 1,
          datos.vacuna_aplicada, datos.lote, datos.fecha, datos.id_centro,
          datos.responsable || null, datos.observaciones || null
      ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_dosis, datos) {
        const sql = `
          UPDATE dosis SET 
              id_persona = ?, id_vacunas = ?, numero_dosis = ?, 
              vacuna_aplicada = ?, lote = ?, fecha = ?, id_centro = ?,
              responsable = ?, observaciones = ?
          WHERE id_dosis = ?`;
      const valores = [
          datos.id_persona, datos.id_vacunas, datos.numero_dosis,
          datos.vacuna_aplicada, datos.lote, datos.fecha, datos.id_centro,
          datos.responsable || null, datos.observaciones || null, id_dosis
      ];
        const [result] = await db.query(sql, valores);
        return result.affectedRows;
    }

    static async eliminar(id_dosis) {
        const [result] = await db.query('DELETE FROM dosis WHERE id_dosis = ?', [id_dosis]);
        return result.affectedRows;
    }
}

module.exports = Dosis;