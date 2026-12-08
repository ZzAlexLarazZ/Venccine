import React, { useState } from 'react';
import './Solicitudes.css';

export default function Solicitudes({ onNavigate }) {
    const [formData, setFormData] = useState({
        cedulaPaciente: '',
        nombrePaciente: '',
        direccionPaciente: '',
        telefonoPaciente: '',
        correoPaciente: '',
        vacunaSolicitada: 'Toxoide Tetánico (Refuerzo)'
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Solicitud enviada con éxito para el paciente ${formData.nombrePaciente}!`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="solicitudes-root">
            {/* Cabecera Institucional Unificada */}
            <header className="teta">
                <i className="fa-solid fa-pills izq"></i>
                <h1>Venccine</h1>
                <div className="subtitulo-sistema">Instituto de Vacunación Nacional</div>
                <i className="fa-solid fa-pills der"></i>
            </header>

            {/* Barra de Navegación Global Unificada */}
            <nav className="navbar-global">
                <a href="#certificados" onClick={(e) => irA(e, 'certificados-publicos.html')}>Certificados Públicos</a>
                <a href="#paciente" onClick={(e) => irA(e, 'registro-paciente.html')}>Nuevo Paciente</a>
                <a href="#vacunacion" onClick={(e) => irA(e, 'registro-vacunacion.html')}>Registrar Dosis</a>
                <a href="#detalle" onClick={(e) => irA(e, 'detalle-certificado.html')}>Detalle Certificado</a>
                <a href="#centros" onClick={(e) => irA(e, 'registro-centro.html')}>Centros de Salud</a>
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')}>Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')} className="activo">Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de la Sección */}
            <div className="titulo">
                <h1>Solicitud de Vacunación</h1>
            </div>

            {/* Contenedor Principal del Formulario */}
            <main className="container">
                <h2>Ingrese sus datos para enviar su solicitud:</h2>

                <form onSubmit={handleSubmit}>
                    {/* Cédula del Paciente */}
                    <div className="info-group">
                        <label htmlFor="cedulaPaciente" className="info-label">Cédula del Paciente:</label>
                        <input
                            type="text"
                            id="cedulaPaciente"
                            className="info-input"
                            value={formData.cedulaPaciente}
                            onChange={handleChange}
                            placeholder="Ej: V-28541230"
                            required
                        />
                    </div>

                    {/* Nombre Completo */}
                    <div className="info-group">
                        <label htmlFor="nombrePaciente" className="info-label">Nombre Completo:</label>
                        <input
                            type="text"
                            id="nombrePaciente"
                            className="info-input"
                            value={formData.nombrePaciente}
                            onChange={handleChange}
                            placeholder="Ej: Álvaro Alejandro Manzanilla Lara"
                            required
                        />
                    </div>

                    {/* Dirección */}
                    <div className="info-group">
                        <label htmlFor="direccionPaciente" className="info-label">Dirección de Residencia:</label>
                        <input
                            type="text"
                            id="direccionPaciente"
                            className="info-input"
                            value={formData.direccionPaciente}
                            onChange={handleChange}
                            placeholder="Ej: Aragua, Maracay, El Castaño"
                            required
                        />
                    </div>

                    {/* Número Telefónico */}
                    <div className="info-group">
                        <label htmlFor="telefonoPaciente" className="info-label">Número Telefónico:</label>
                        <input
                            type="tel"
                            id="telefonoPaciente"
                            className="info-input"
                            value={formData.telefonoPaciente}
                            onChange={handleChange}
                            placeholder="Ej: +58 424-1589224"
                            required
                        />
                    </div>

                    {/* Correo Electrónico */}
                    <div className="info-group">
                        <label htmlFor="correoPaciente" className="info-label">Correo Electrónico:</label>
                        <input
                            type="email"
                            id="correoPaciente"
                            className="info-input"
                            value={formData.correoPaciente}
                            onChange={handleChange}
                            placeholder="Ej: alvren_master@gmail.com"
                            required
                        />
                    </div>

                    {/* Dosis / Vacuna a Solicitar */}
                    <div className="info-group">
                        <label htmlFor="vacunaSolicitada" className="info-label">Dosis / Vacuna a Aplicar:</label>
                        <select
                            id="vacunaSolicitada"
                            className="info-select"
                            value={formData.vacunaSolicitada}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Seleccione una vacuna...</option>
                            <option value="Toxoide Tetánico (Refuerzo)">Toxoide Tetánico (Refuerzo)</option>
                            <option value="Fiebre Amarilla (Dosis Única)">Fiebre Amarilla (Dosis Única)</option>
                            <option value="COVID-19 (Dosis de Refuerzo)">COVID-19 (Dosis de Refuerzo)</option>
                            <option value="Hepatitis B (Segunda Dosis)">Hepatitis B (Segunda Dosis)</option>
                            <option value="Influenza Estacional">Influenza Estacional</option>
                            <option value="Pentavalente">Pentavalente</option>
                        </select>
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-acciones">
                        <button type="reset" className="btn btn-limpiar">Limpiar</button>
                        <button type="submit" className="btn btn-enviar">Enviar Solicitud</button>
                    </div>
                </form>
            </main>
        </div>
    );
}