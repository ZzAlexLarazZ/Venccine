const db = require('../config/db');

class CertSalud {
    static async obtenerTodos() {
        const sql = `
          SELECT cs.*, p.cedula, p.primer_nombre, p.primer_apellido,
                 p.alergias, p.afecciones, p.direccion AS direccion_paciente,
                 d.lote, d.numero_dosis, d.observaciones AS obs_dosis, v.nombre AS vacuna
            FROM cert_salud cs
            INNER JOIN personas p ON cs.id_persona = p.id_persona
            INNER JOIN dosis d ON cs.id_dosis = d.id_dosis
            INNER JOIN vacunas v ON d.id_vacunas = v.id_vacunas`;
        const [rows] = await db.query(sql);
        return rows;
    }

    static async obtenerPorCodigo(codigo) {
        const sql = `
          SELECT cs.*, p.*, d.fecha AS fecha_vacunacion, d.lote, d.observaciones AS obs_dosis, d.responsable, v.nombre AS vacuna, c.nombre AS centro
            FROM cert_salud cs
            INNER JOIN personas p ON cs.id_persona = p.id_persona
            INNER JOIN dosis d ON cs.id_dosis = d.id_dosis
            INNER JOIN vacunas v ON d.id_vacunas = v.id_vacunas
            INNER JOIN centro c ON d.id_centro = c.id_centro
            WHERE cs.codigo = ?`;
        const [rows] = await db.query(sql, [codigo]);
        return rows[0];
    }

   static async crear({ id_examen, id_dosis, codigo, fecha_emision, direccion, id_persona, observaciones }) {
      const sql = `
          INSERT INTO cert_salud (id_examen, id_dosis, codigo, fecha_emision, direccion, id_persona, observaciones)
          VALUES (?, ?, ?, COALESCE(?, CURRENT_DATE), ?, ?, ?)`;
      const [result] = await db.query(sql, [id_examen, id_dosis, codigo, fecha_emision, direccion, id_persona, observaciones || null]);
      return result.insertId;
  }

   static async actualizar(id, { id_examen, id_dosis, codigo, fecha_emision, direccion, id_persona, observaciones }) {
      const sql = `
          UPDATE cert_salud SET 
              id_examen = ?, id_dosis = ?, codigo = ?, 
              fecha_emision = ?, direccion = ?, id_persona = ?, observaciones = ?
          WHERE id = ?`;
      const [result] = await db.query(sql, [id_examen, id_dosis, codigo, fecha_emision, direccion, id_persona, observaciones || null, id]);
      return result.affectedRows;
  }

    static async eliminar(id) {
        const [result] = await db.query('DELETE FROM cert_salud WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = CertSalud;