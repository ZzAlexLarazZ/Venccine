const db = require('../config/db');

class Solicitud {
    static async asegurarTabla() {
        const sql = `
            CREATE TABLE IF NOT EXISTS solicitudes (
                id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
                id_persona INT NULL,
                cedula VARCHAR(25) NOT NULL,
                nombre_paciente VARCHAR(150) NOT NULL,
                direccion VARCHAR(255) NULL,
                telefono VARCHAR(50) NULL,
                correo VARCHAR(120) NULL,
                id_vacuna INT NULL,
                nombre_vacuna VARCHAR(120) NOT NULL,
                centro_asignado VARCHAR(150) NULL,
                motivo_rechazo TEXT NULL,
                fecha_solicitud DATE DEFAULT (CURRENT_DATE),
                estatus VARCHAR(30) DEFAULT 'Pendiente'
            )`;
        await db.query(sql);
    }

    static async obtenerTodas() {
        await this.asegurarTabla();
        const [rows] = await db.query('SELECT * FROM solicitudes ORDER BY id_solicitud DESC');
        return rows;
    }

    static async crear(datos) {
        await this.asegurarTabla();
        const sql = `
            INSERT INTO solicitudes 
            (id_persona, cedula, nombre_paciente, direccion, telefono, correo, id_vacuna, nombre_vacuna, fecha_solicitud, estatus)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, COALESCE(?, CURRENT_DATE), ?)`;
        const valores = [
            datos.id_persona || null,
            datos.cedula,
            datos.nombre_paciente,
            datos.direccion || null,
            datos.telefono || null,
            datos.correo || null,
            datos.id_vacuna || null,
            datos.nombre_vacuna,
            datos.fecha_solicitud || null,
            datos.estatus || 'Pendiente'
        ];
        const [result] = await db.query(sql, valores);
        return result.insertId;
    }

    static async actualizar(id_solicitud, datos) {
        await this.asegurarTabla();
        const sql = `
            UPDATE solicitudes SET 
                estatus = COALESCE(?, estatus),
                centro_asignado = COALESCE(?, centro_asignado),
                motivo_rechazo = COALESCE(?, motivo_rechazo)
            WHERE id_solicitud = ?`;
        const [result] = await db.query(sql, [
            datos.estatus || null,
            datos.centro_asignado || null,
            datos.motivo_rechazo || null,
            id_solicitud
        ]);
        return result.affectedRows;
    }

    static async eliminar(id_solicitud) {
        await this.asegurarTabla();
        const [result] = await db.query('DELETE FROM solicitudes WHERE id_solicitud = ?', [id_solicitud]);
        return result.affectedRows;
    }
}

module.exports = Solicitud;