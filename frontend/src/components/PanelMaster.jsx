import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './PanelMaster.css';

const API_URL = 'http://localhost:3000/api';

export default function PanelMaster({ onNavigate }) {
    const [busqueda, setBusqueda] = useState('');
    const [centros, setCentros] = useState([]);
    const [kpis, setKpis] = useState({
        registrados: 0,
        alDia: 0,
        pendientes: 0
    });
    const [cargando, setCargando] = useState(true);

    // Cargar métricas y centros de salud desde MySQL al abrir el panel
    useEffect(() => {
        const cargarDatosPanel = async () => {
            try {
                const [resCentros, resPersonas, resDosis] = await Promise.all([
                    fetch(`${API_URL}/centros`),
                    fetch(`${API_URL}/personas`),
                    fetch(`${API_URL}/dosis`)
                ]);

                const dataCentros = resCentros.ok ? await resCentros.json() : [];
                const dataPersonas = resPersonas.ok ? await resPersonas.json() : [];
                const dataDosis = resDosis.ok ? await resDosis.json() : [];

                setCentros(Array.isArray(dataCentros) ? dataCentros : []);

                // Calcular KPIs reales a partir de personas y dosis registradas
                const totalRegistrados = Array.isArray(dataPersonas) ? dataPersonas.length : 0;
                const personasVacunadas = Array.isArray(dataDosis)
                    ? new Set(dataDosis.map((d) => d.id_persona)).size
                    : 0;
                const totalPendientes = Math.max(0, totalRegistrados - personasVacunadas);

                setKpis({
                    registrados: totalRegistrados,
                    alDia: personasVacunadas,
                    pendientes: totalPendientes
                });
            } catch (error) {
                console.error('Error conectando con el backend:', error);
            } finally {
                setCargando(false);
            }
        };

        cargarDatosPanel();
    }, []);

// Consultar paciente real por cédula en /api/personas/:cedula
    const handleConsultar = async (e) => {
        e.preventDefault();
        const cedulaLimpia = busqueda.trim();

        if (!cedulaLimpia) {
            Swal.fire('Campo vacío', 'Ingresa una cédula para consultar el expediente.', 'warning');
            return;
        }

        try {
            const respuesta = await fetch(`${API_URL}/personas/${encodeURIComponent(cedulaLimpia)}`);

            if (respuesta.status === 404) {
                Swal.fire(
                    'No encontrado',
                    `No existe ningún paciente registrado con la cédula ${cedulaLimpia}.`,
                    'info'
                );
                return;
            }

            if (!respuesta.ok) {
                throw new Error('Error en la consulta');
            }

            const paciente = await respuesta.json();

            const nombreCompleto = [
                paciente.primer_nombre,
                paciente.segundo_nombre,
                paciente.primer_apellido,
                paciente.segundo_apellido
            ]
                .filter(Boolean)
                .join(' ');

            const fechaNac = paciente.fecha_nacimiento
                ? new Date(paciente.fecha_nacimiento).toLocaleDateString('es-VE')
                : 'No registrada';

            Swal.fire({
                title: 'Expediente Nacional Encontrado',
                html: `
                    <div style="text-align: left; line-height: 1.7;">
                        <p><strong>Paciente:</strong> ${nombreCompleto || 'Sin nombre'}</p>
                        <p><strong>Cédula:</strong> ${paciente.cedula}</p>
                        <p><strong>Fecha de Nacimiento:</strong> ${fechaNac}</p>
                        <p><strong>Teléfono:</strong> ${paciente.telefono || 'No registrado'}</p>
                        <p><strong>Correo:</strong> ${paciente.correo || 'No registrado'}</p>
                    </div>
                `,
                icon: 'success',
                confirmButtonText: 'Cerrar'
            });
        } catch (error) {
            Swal.fire(
                'Error de conexión',
                'No se pudo conectar con el servidor. Verifica que el backend esté encendido en el puerto 3000.',
                'error'
            );
        }
    };

    const irA = (e, vista) => {
        e.preventDefault();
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
                        <div className="kpi-number">
                            {cargando ? '...' : kpis.registrados.toLocaleString('es-VE')}
                        </div>
                    </div>

                    <div className="kpi-card up-to-date">
                        <div className="kpi-label">Pacientes al Día</div>
                        <div className="kpi-number">
                            {cargando ? '...' : kpis.alDia.toLocaleString('es-VE')}
                        </div>
                    </div>

                    <div className="kpi-card pending">
                        <div className="kpi-label">Vacunas Pendientes</div>
                        <div className="kpi-number">
                            {cargando ? '...' : kpis.pendientes.toLocaleString('es-VE')}
                        </div>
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
                                {cargando ? (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                            Cargando centros de salud desde la base de datos...
                                        </td>
                                    </tr>
                                ) : centros.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                            No hay centros de salud registrados todavía en la base de datos.
                                        </td>
                                    </tr>
                                ) : (
                                    centros.map((centro) => (
                                        <tr key={centro.id_centro}>
                                            <td>
                                                {centro.codigo || `CEN-${String(centro.id_centro).padStart(3, '0')}`}
                                            </td>
                                            <td>
                                                <strong>{centro.nombre}</strong>
                                            </td>
                                            <td>
                                                {centro.director || centro.responsable || centro.encargado || 'Director Asignado'}
                                            </td>
                                            <td>{centro.estado || 'No especificado'}</td>
                                            <td>{centro.municipio || centro.parroquia || 'No especificado'}</td>
                                            <td>
                                                <span className="status-badge status-active">
                                                    {centro.estatus || 'Operativo'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}