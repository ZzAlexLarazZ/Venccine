const db = require('../config/db');

class Persona {
    static async obtenerTodas() {
        const [rows] = await db.query('SELECT * FROM personas ORDER BY id_persona DESC');
        return rows;
    }

    static async obtenerPorCedula(cedula) {
        const [rows] = await db.query('SELECT * FROM personas WHERE cedula = ?', [cedula]);
        return rows[0];
    }

    static async crear(datos) {
       const sql = `
          INSERT INTO personas (
              tipo_documento, cedula, primer_nombre, segundo_nombre, 
              primer_apellido, segundo_apellido, fecha_nacimiento, 
              genero, telefono, correo, grupo_sanguineo, tutor_legal,
              direccion, alergias, afecciones
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
      const valores = [
          datos.tipo_documento || 'V', datos.cedula, datos.primer_nombre, datos.segundo_nombre,
          datos.primer_apellido, datos.segundo_apellido, datos.fecha_nacimiento,
          datos.genero, datos.telefono, datos.correo, datos.grupo_sanguineo, datos.tutor_legal,
          datos.direccion || null, datos.alergias || null, datos.afecciones || null
      ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_persona, datos) {
       const sql = `
          UPDATE personas SET 
              tipo_documento = ?, cedula = ?, primer_nombre = ?, segundo_nombre = ?, 
              primer_apellido = ?, segundo_apellido = ?, fecha_nacimiento = ?, 
              genero = ?, telefono = ?, correo = ?, grupo_sanguineo = ?, tutor_legal = ?,
              direccion = ?, alergias = ?, afecciones = ?
          WHERE id_persona = ?`;
      const valores = [
          datos.tipo_documento, datos.cedula, datos.primer_nombre, datos.segundo_nombre,
          datos.primer_apellido, datos.segundo_apellido, datos.fecha_nacimiento,
          datos.genero, datos.telefono, datos.correo, datos.grupo_sanguineo, datos.tutor_legal,
          datos.direccion || null, datos.alergias || null, datos.afecciones || null,
          id_persona
      ];
        const [result] = await db.query(sql, valores);
        return result.affectedRows;
    }

    static async eliminar(id_persona) {
        const [result] = await db.query('DELETE FROM personas WHERE id_persona = ?', [id_persona]);
        return result.affectedRows;
    }
}

module.exports = Persona;