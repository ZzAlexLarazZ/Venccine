import React, { useState } from 'react';
import './ValidacionComprobante.css';

export default function ValidacionComprobante({ onNavigate }) {
    const [formData, setFormData] = useState({
        cedulaIdentidad: 'V-24723425',
        nombreCompleto: 'Maikol Daniel Yaksom Jimenez',
        centroValidador: 'Instituto de Vacunación Nacional Panconqueso (IVNP) - Sede Central Caracas',
        fechaValidacion: '2026-02-12',
        observacionesClinicas: 'Paciente apto, sin reacciones adversas registradas tras la administración de la vacuna. Próxima cita programada para refuerzo anual.'
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Validación guardada y emitida exitosamente para el paciente ${formData.nombreCompleto}!`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="validacion-comprobante-root">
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
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')} className="activo">Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <h1>Observaciones sobre el Paciente Atendido</h1>
            </div>

            {/* Contenedor Principal del Formulario */}
            <main className="container">
                <h2><i className="fa-solid fa-notes-medical" style={{ color: 'var(--primary)' }}></i> Formulario de Validación y Certificación Médica</h2>

                <form onSubmit={handleSubmit}>

                    {/* Identificación del Paciente */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '0.5rem' }}>
                        <div className="info-group">
                            <label htmlFor="cedulaIdentidad" className="info-label">Cédula de Identidad:</label>
                            <input
                                type="text"
                                id="cedulaIdentidad"
                                className="info-input"
                                value={formData.cedulaIdentidad}
                                onChange={handleChange}
                                placeholder="Ej: V-24723425"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="nombreCompleto" className="info-label">Nombre Completo:</label>
                            <input
                                type="text"
                                id="nombreCompleto"
                                className="info-input"
                                value={formData.nombreCompleto}
                                onChange={handleChange}
                                placeholder="Ej: Maikol Daniel Yaksom Jimenez"
                                required
                            />
                        </div>
                    </div>

                    {/* Centro y Fecha de Emisión */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '0.5rem' }}>
                        <div className="info-group">
                            <label htmlFor="centroValidador" className="info-label">Centro de Salud Validador:</label>
                            <input
                                type="text"
                                id="centroValidador"
                                className="info-input"
                                value={formData.centroValidador}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="fechaValidacion" className="info-label">Fecha de Evaluación:</label>
                            <input
                                type="date"
                                id="fechaValidacion"
                                className="info-input"
                                value={formData.fechaValidacion}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Observaciones Clínicas */}
                    <div className="info-group">
                        <label htmlFor="observacionesClinicas" className="info-label">Observaciones Generales y Diagnóstico:</label>
                        <textarea
                            id="observacionesClinicas"
                            className="info-textarea"
                            value={formData.observacionesClinicas}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    {/* Sello Digital y Código de Validación */}
                    <div className="info-group">
                        <label className="info-label">Firma / Sello Digital Autenticado:</label>
                        <div className="info-badge-readonly">
                            <i className="fa-solid fa-certificate" style={{ color: 'var(--primary)' }}></i> VERIFICADO_AUTORIZADO_2026
                        </div>
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-acciones">
                        <button type="reset" className="btn btn-limpiar">Limpiar</button>
                        <button type="submit" className="btn btn-enviar">Guardar y Emitir Validación</button>
                    </div>
                </form>
            </main>
        </div>
    );
}