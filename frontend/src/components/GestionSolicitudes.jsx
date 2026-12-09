import React, { useState, useEffect } from 'react';
import './GestionSolicitudes.css';

const API_URL = 'http://localhost:3000/api';

export default function GestionSolicitudes({ onNavigate }) {
    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarSolicitudes = async () => {
            try {
                const [resSol, resPers, resVacunas] = await Promise.allSettled([
                    fetch(`${API_URL}/solicitudes`),
                    fetch(`${API_URL}/personas`),
                    fetch(`${API_URL}/vacunas`)
                ]);

                const listaSol =
                    resSol.status === 'fulfilled' && resSol.value.ok ? await resSol.value.json() : [];
                const listaPers =
                    resPers.status === 'fulfilled' && resPers.value.ok ? await resPers.value.json() : [];
                const listaVacunas =
                    resVacunas.status === 'fulfilled' && resVacunas.value.ok ? await resVacunas.value.json() : [];

                if (!Array.isArray(listaSol)) {
                    setSolicitudes([]);
                    return;
                }

                // Filtrar las solicitudes pendientes (o sin estatus cerrado) y enriquecer con cédula y nombre de vacuna
                const formateadas = listaSol
                    .filter((item) => {
                        const est = (item.estatus || item.estado || 'pendiente').toLowerCase();
                        return est === 'pendiente' || est === 'en proceso' || est === 'solicitada';
                    })
                    .map((item, index) => {
                        const personaObj = Array.isArray(listaPers)
                            ? listaPers.find((p) => p.id_persona === item.id_persona || p.cedula === item.cedula)
                            : null;

                        const vacunaObj = Array.isArray(listaVacunas)
                            ? listaVacunas.find((v) => v.id_vacuna === item.id_vacuna)
                            : null;

                        const cedulaFinal =
                            item.cedula || (personaObj ? personaObj.cedula : `ID-${item.id_persona || index + 1}`);

                        const nombreVacuna =
                            item.nombre_vacuna ||
                            item.vacuna ||
                            (vacunaObj ? vacunaObj.nombre || vacunaObj.nombre_vacuna : 'Vacuna por asignar');

                        const dosisTexto = item.numero_dosis || item.dosis;

                        return {
                            ...item,
                            cedula: cedulaFinal,
                            vacuna: dosisTexto ? `${nombreVacuna} (${dosisTexto})` : nombreVacuna
                        };
                    });

                setSolicitudes(formateadas);
            } catch (error) {
                console.error('Error al cargar solicitudes pendientes:', error);
            } finally {
                setCargando(false);
            }
        };

        cargarSolicitudes();
    }, []);

    const irA = (e, vista, solicitudSeleccionada = null) => {
        e.preventDefault();
        if (solicitudSeleccionada) {
            localStorage.setItem('solicitudSeleccionada', JSON.stringify(solicitudSeleccionada));
        }
        if (onNavigate) {
            onNavigate(vista);
        }
    };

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
                            {cargando ? (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                        Cargando solicitudes pendientes desde la base de datos...
                                    </td>
                                </tr>
                            ) : solicitudes.length === 0 ? (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', padding: '1.5rem' }}>
                                        No hay solicitudes pendientes por gestionar en este momento.
                                    </td>
                                </tr>
                            ) : (
                                solicitudes.map((item, index) => (
                                    <tr key={item.id_solicitud || index}>
                                        <td><strong>{item.cedula}</strong></td>
                                        <td>{item.vacuna}</td>
                                        <td style={{ textAlign: 'center' }}>
                                            <a
                                                href="#detalle-solicitud"
                                                onClick={(e) => irA(e, 'detalle-solicitud', item)}
                                                className="btn-detalles"
                                            >
                                                <i className="fa-solid fa-eye"></i> Ver detalles
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}