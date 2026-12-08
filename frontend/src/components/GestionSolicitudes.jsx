import React from 'react';
import './GestionSolicitudes.css';

export default function GestionSolicitudes({ onNavigate }) {

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    const solicitudes = [
        { cedula: 'V-26451892', vacuna: 'Fiebre Amarilla (Primera Dosis)' },
        { cedula: 'V-19823410', vacuna: 'Toxoide Tetánico (Refuerzo)' },
        { cedula: 'V-30124598', vacuna: 'Hepatitis B (Segunda Dosis)' },
        { cedula: 'V-24510983', vacuna: 'Pentavalente (Infantil)' }
    ];

    return (
        <div className="gestion-solicitudes-root">
            {/* Cabecera Institucional Unificada */}
            <header className="teta">
                <i className="fa-solid fa-pills izq"></i>
                <h1>Venccine</h1>
                <div className="subtitulo-sistema">Instituto de Vacunación Nacional</div>
                <i className="fa-solid fa-pills der"></i>
            </header>

            {/* Barra de Navegación Global */}
            <nav className="navbar-global">
                <a href="#certificados" onClick={(e) => irA(e, 'certificados-publicos.html')}>Certificados Públicos</a>
                <a href="#paciente" onClick={(e) => irA(e, 'registro-paciente.html')}>Nuevo Paciente</a>
                <a href="#vacunacion" onClick={(e) => irA(e, 'registro-vacunacion.html')}>Registrar Dosis</a>
                <a href="#detalle" onClick={(e) => irA(e, 'detalle-certificado.html')}>Detalle Certificado</a>
                <a href="#centros" onClick={(e) => irA(e, 'registro-centro.html')}>Centros de Salud</a>
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')}>Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')} className="activo">Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <i className="fa-solid fa-calendar-check" style={{ color: 'var(--primary)' }}></i>
                <h1>Gestión de Solicitudes de Vacunación</h1>
            </div>

            {/* Contenedor Principal de la Tabla de Solicitudes */}
            <main className="container">
                <h2><i className="fa-solid fa-inbox" style={{ color: 'var(--primary)' }}></i> Listado de Solicitudes Pendientes</h2>

                <div className="tabla-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Cédula de Identidad</th>
                                <th>Vacuna Solicitada</th>
                                <th style={{ textAlign: 'center' }}>Acción Administrativa</th>
                            </tr>
                        </thead>
                        <tbody>
                            {solicitudes.map((item, index) => (
                                <tr key={index}>
                                    <td><strong>{item.cedula}</strong></td>
                                    <td>{item.vacuna}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <a
                                            href="#detalle-solicitud"
                                            onClick={(e) => irA(e, 'detalle-solicitud')}
                                            className="btn-detalles"
                                        >
                                            <i className="fa-solid fa-eye"></i> Ver detalles
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}