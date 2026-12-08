import React, { useState } from 'react';
import './PanelMaster.css';

export default function PanelMaster({ onNavigate }) {
    const [busqueda, setBusqueda] = useState('');

    const handleConsultar = (e) => {
        e.preventDefault();
        alert(`Consultando expediente nacional para la cédula: ${busqueda}`);
    };

    const irA = (e, vista) => {
        e.preventDefault(); // Evita que el navegador recargue la página
        if (onNavigate) onNavigate(vista);
    };

    return (
        <div className="panel-master-root">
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
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')} className="activo">Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Indicador de Sección y Rol Máster */}
            <div className="titulo">
                <i className="fa-solid fa-crown" style={{ color: '#f59e0b', fontSize: '1.4rem' }}></i>
                <h2>Panel Máster de Control Epidemiológico</h2>
            </div>

            <main>
                {/* Filtro de Búsqueda de Pacientes por Cédula */}
                <section className="search-section">
                    <form onSubmit={handleConsultar} className="search-box">
                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Consultar expediente nacional por cédula (Ej: V-12345678)..."
                        />
                        <button type="submit">Consultar</button>
                    </form>
                </section>

                {/* Métricas Principales (KPIs) */}
                <section className="kpi-container">
                    <div className="kpi-card">
                        <div className="kpi-label">Pacientes Registrados</div>
                        <div className="kpi-number">1,245,890</div>
                    </div>

                    <div className="kpi-card up-to-date">
                        <div className="kpi-label">Pacientes al Día</div>
                        <div className="kpi-number">982,140</div>
                    </div>

                    <div className="kpi-card pending">
                        <div className="kpi-label">Vacunas Pendientes</div>
                        <div className="kpi-number">263,750</div>
                    </div>
                </section>

                {/* Red Nacional de Centros de Salud */}
                <section className="centers-section">
                    <h2>
                        <i className="fa-solid fa-hospital" style={{ color: 'var(--primary)' }}></i>
                        Centros de Salud Registrados en el Sistema
                    </h2>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Nombre del Centro de Salud</th>
                                    <th>Persona a Cargo (Director/a)</th>
                                    <th>Estado</th>
                                    <th>Municipio / Localidad</th>
                                    <th>Estado Operativo</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>IVNP-001</td>
                                    <td><strong>Instituto de Vacunación Nacional Panconqueso (IVNP)</strong></td>
                                    <td>Dr. Guillermo Parra</td>
                                    <td>Distrito Capital</td>
                                    <td>Caracas</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>FS-002</td>
                                    <td><strong>Centro Clínico Fénix Salud</strong></td>
                                    <td>Dr. Alberto Canorea</td>
                                    <td>Distrito Capital</td>
                                    <td>San Bernardino</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>HUC-003</td>
                                    <td>Hospital Universitario de Caracas</td>
                                    <td>Dra. Beatriz Villasmil</td>
                                    <td>Distrito Capital</td>
                                    <td>Libertador</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>HJM-004</td>
                                    <td>Hospital José María Vargas</td>
                                    <td>Dr. Carlos Sequera</td>
                                    <td>La Guaira</td>
                                    <td>Vargas</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>CDI-005</td>
                                    <td>CDI Alberto Granado</td>
                                    <td>Dra. Rosaura Infante</td>
                                    <td>Guárico</td>
                                    <td>San Juan de los Morros</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>CHET-006</td>
                                    <td>Ciudad Hospitalaria Enrique Tejera</td>
                                    <td>Dr. Fernando Rivas</td>
                                    <td>Carabobo</td>
                                    <td>Valencia</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>HOM-007</td>
                                    <td>Hospital Central de Maracay</td>
                                    <td>Dra. Patricia Ledezma</td>
                                    <td>Aragua</td>
                                    <td>Girardot</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                                <tr>
                                    <td>HUM-008</td>
                                    <td>Hospital Universitario de Maracaibo</td>
                                    <td>Dr. Javier Finol</td>
                                    <td>Zulia</td>
                                    <td>Maracaibo</td>
                                    <td><span className="status-badge status-active">Operativo</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}