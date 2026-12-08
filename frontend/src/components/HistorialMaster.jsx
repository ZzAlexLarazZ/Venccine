import React, { useState } from 'react';
import './HistorialMaster.css';

export default function HistorialMaster({ onNavigate }) {
    const [buscarCedula, setBuscarCedula] = useState('V-5906772');
    const [filtroPeriodo, setFiltroPeriodo] = useState('Histórico completo');

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="historial-master-root">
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
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')} className="activo">Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <h1>Historial de Vacunación (Máster)</h1>
            </div>

            {/* Barra de Filtros y Búsqueda */}
            <section className="papita">
                <div className="search-box">
                    <label htmlFor="buscarCedula">Buscar por Cédula:</label>
                    <input
                        type="text"
                        id="buscarCedula"
                        value={buscarCedula}
                        onChange={(e) => setBuscarCedula(e.target.value)}
                        placeholder="Ej: V-12345678"
                    />
                </div>
                <div className="search-box">
                    <label htmlFor="filtroPeriodo">Filtrar por Período de Tiempo:</label>
                    <select
                        id="filtroPeriodo"
                        value={filtroPeriodo}
                        onChange={(e) => setFiltroPeriodo(e.target.value)}
                    >
                        <option>Seleccione un período...</option>
                        <option>Último mes</option>
                        <option>Últimos 3 meses</option>
                        <option>Este año (2026)</option>
                        <option>Histórico completo</option>
                    </select>
                </div>
            </section>

            {/* Ficha del Expediente Consultado */}
            <main className="container">
                <h2><i className="fa-solid fa-id-card" style={{ color: 'var(--primary)' }}></i> Expediente del Paciente Cédula: {buscarCedula}</h2>

                {/* Datos Específicos de la Dosis */}
                <div className="info-group">
                    <span className="info-label">Fecha de Vacunación:</span>
                    <div className="info-value">30/03/2022</div>
                </div>

                <div className="info-group">
                    <span className="info-label">Dosis Colocada:</span>
                    <div className="info-value">Segunda Dosis (Fiebre Amarilla / COVID-19)</div>
                </div>

                {/* Tarjeta Interna: Datos Personales del Paciente */}
                <div className="bloque-paciente">
                    <h5><i className="fa-solid fa-user-check"></i> Ficha de Identidad del Titular</h5>

                    <div className="info-group">
                        <span className="info-label">Nombre Completo:</span>
                        <div className="info-value">Juan Eloy Sanchez Hito</div>
                    </div>

                    <div className="info-group">
                        <span className="info-label">Dirección Domiciliaria:</span>
                        <div className="info-value">Falcón, Coro, Las Velitas</div>
                    </div>

                    <div className="info-group" style={{ marginBottom: 0 }}>
                        <span className="info-label">Correo Electrónico:</span>
                        <div className="info-value">eloy_hito0909@gmail.com</div>
                    </div>
                </div>

                {/* Trazabilidad Sanitaria y Centro de Aplicación */}
                <div className="info-group">
                    <span className="info-label">Centro de Salud donde fue atendido:</span>
                    <div className="info-value">Centro Clínico Fénix Salud</div>
                </div>

                <div className="info-group">
                    <span className="info-label">Lote de Vacuna:</span>
                    <div className="info-value">LOTE-VC2026-09A</div>
                </div>

                <div className="info-group">
                    <span className="info-label">Personal Responsable:</span>
                    <div className="info-value">Dra. María Alejandra Pérez (Enfermería Principal)</div>
                </div>
            </main>
        </div>
    );
}