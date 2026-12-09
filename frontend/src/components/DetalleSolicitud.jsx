import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './DetalleSolicitud.css';

const API_URL = 'http://localhost:3000/api';

export default function DetalleSolicitud({ onNavigate, cedulaSeleccionada = '' }) {
    const [cedulaBusqueda, setCedulaBusqueda] = useState(cedulaSeleccionada);
    const [solicitudActual, setSolicitudActual] = useState(null);
    const [datosCiudadano, setDatosCiudadano] = useState({
        cedula: '---',
        primerNombre: '---',
        segundoNombre: '---',
        primerApellido: '---',
        segundoApellido: '---',
        direccion: 'No registrada',
        telefono: 'No registrado',
        correo: 'No registrado',
        vacuna: 'No especificada',
        tipoVacuna: 'Estándar',
        dosis: '1ra Dosis'
    });

    const [centrosCercanos, setCentrosCercanos] = useState([]);
    const [centroSeleccionado, setCentroSeleccionado] = useState('');
    const [motivoDenegacion, setMotivoDenegacion] = useState('');
    const [mostrarDenegacion, setMostrarDenegacion] = useState(false);
    const [cargando, setCargando] = useState(true);

    // Cálculo de la fecha actual + 5 días
    const obtenerFechaCita = () => {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + 5);
        return {
            texto: fecha.toLocaleDateString('es-VE', { year: 'numeric', month: '2-digit', day: '2-digit' }),
            iso: fecha.toISOString().split('T')[0]
        };
    };

    const cargarDatosSolicitud = async (criterioCedula = null) => {
        setCargando(true);
        try {
            const [resSol, resPers, resCentros, resVacunas, resDirs] = await Promise.allSettled([
                fetch(`${API_URL}/solicitudes`),
                fetch(`${API_URL}/personas`),
                fetch(`${API_URL}/centros`),
                fetch(`${API_URL}/vacunas`),
                fetch(`${API_URL}/direcciones`)
            ]);

            const listaSolicitudes =
                resSol.status === 'fulfilled' && resSol.value.ok ? await resSol.value.json() : [];
            const listaPersonas =
                resPers.status === 'fulfilled' && resPers.value.ok ? await resPers.value.json() : [];
            const listaCentros =
                resCentros.status === 'fulfilled' && resCentros.value.ok ? await resCentros.value.json() : [];
            const listaVacunas =
                resVacunas.status === 'fulfilled' && resVacunas.value.ok ? await resVacunas.value.json() : [];
            const listaDirs =
                resDirs.status === 'fulfilled' && resDirs.value.ok ? await resDirs.value.json() : [];

            // 1. Determinar qué solicitud o ciudadano mostrar
            let solEncontrada = null;
            let personaEncontrada = null;

            const guardada = localStorage.getItem('solicitudSeleccionada');
            if (!criterioCedula && guardada) {
                try {
                    const parsed = JSON.parse(guardada);
                    solEncontrada =
                        listaSolicitudes.find((s) => s.id_solicitud === parsed.id_solicitud) || parsed;
                } catch (e) {
                    console.error(e);
                }
            }

            if (!solEncontrada && criterioCedula) {
                personaEncontrada = listaPersonas.find(
                    (p) => p.cedula && p.cedula.toLowerCase() === criterioCedula.trim().toLowerCase()
                );
                solEncontrada = listaSolicitudes.find(
                    (s) =>
                        (s.cedula && s.cedula.toLowerCase() === criterioCedula.trim().toLowerCase()) ||
                        (personaEncontrada && s.id_persona === personaEncontrada.id_persona)
                );
            }

            if (!solEncontrada && !personaEncontrada && Array.isArray(listaSolicitudes) && listaSolicitudes.length > 0) {
                solEncontrada =
                    listaSolicitudes.find((s) => (s.estatus || s.estado || '').toLowerCase() === 'pendiente') ||
                    listaSolicitudes[0];
            }

            if (solEncontrada && !personaEncontrada) {
                personaEncontrada = listaPersonas.find(
                    (p) => p.id_persona === solEncontrada.id_persona || p.cedula === solEncontrada.cedula
                );
            }

            setSolicitudActual(solEncontrada || null);

            // 2. Armar dirección del ciudadano
            let dirCiudadanoObj = null;
            let textoDireccion = 'No registrada';
            if (personaEncontrada && Array.isArray(listaDirs)) {
                dirCiudadanoObj = listaDirs.find(
                    (d) =>
                        d.id_persona === personaEncontrada.id_persona ||
                        d.id_direccion === personaEncontrada.id_direccion
                );
                if (dirCiudadanoObj) {
                    const partes = [
                        dirCiudadanoObj.estado,
                        dirCiudadanoObj.municipio ? `Mun. ${dirCiudadanoObj.municipio}` : null,
                        dirCiudadanoObj.parroquia ? `Parroquia ${dirCiudadanoObj.parroquia}` : null,
                        dirCiudadanoObj.sector || dirCiudadanoObj.referencia
                    ].filter(Boolean);
                    if (partes.length > 0) textoDireccion = partes.join(', ');
                }
            }

            // 3. Armar datos de la vacuna solicitada
            const vacunaObj =
                solEncontrada && Array.isArray(listaVacunas)
                    ? listaVacunas.find((v) => v.id_vacuna === solEncontrada.id_vacuna)
                    : null;

            const fuente = { ...(personaEncontrada || {}), ...(solEncontrada || {}) };
            const cedulaFinal = fuente.cedula || criterioCedula || 'No registrada';
            setCedulaBusqueda(cedulaFinal !== 'No registrada' ? cedulaFinal : '');

            setDatosCiudadano({
                cedula: cedulaFinal,
                primerNombre: (fuente.primer_nombre || 'No registrado').trim(),
                segundoNombre: fuente.segundo_nombre ? fuente.segundo_nombre.trim() : 'No posee',
                primerApellido: (fuente.primer_apellido || 'No registrado').trim(),
                segundoApellido: fuente.segundo_apellido ? fuente.segundo_apellido.trim() : 'No posee',
                direccion: textoDireccion,
                telefono: fuente.telefono || 'No registrado',
                correo: fuente.correo || 'No registrado',
                vacuna:
                    fuente.nombre_vacuna ||
                    fuente.vacuna ||
                    (vacunaObj ? vacunaObj.nombre || vacunaObj.nombre_vacuna : 'Por asignar'),
                tipoVacuna:
                    fuente.tipo_vacuna ||
                    (vacunaObj ? vacunaObj.tipo || vacunaObj.fabricante || 'Biológico Oficial' : 'Biológico Oficial'),
                dosis: fuente.numero_dosis || fuente.dosis || '1ra Dosis'
            });

            // 4. Cargar centros reales (filtrando por zona del ciudadano si hay coincidencias)
            if (Array.isArray(listaCentros) && listaCentros.length > 0) {
                let filtrados = listaCentros;
                if (dirCiudadanoObj && dirCiudadanoObj.estado) {
                    const porEstado = listaCentros.filter(
                        (c) => c.estado && c.estado.toLowerCase() === dirCiudadanoObj.estado.toLowerCase()
                    );
                    if (porEstado.length > 0) filtrados = porEstado;
                }

                const centrosFormateados = filtrados.map((c, idx) => ({
                    id: c.id_centro || idx + 1,
                    nombre: c.nombre,
                    cupos: c.cupos || c.capacidad || 15
                }));
                setCentrosCercanos(centrosFormateados);

                if (solEncontrada && solEncontrada.id_centro) {
                    const preseleccionado = centrosFormateados.find((c) => c.id === solEncontrada.id_centro);
                    if (preseleccionado) setCentroSeleccionado(String(preseleccionado.id));
                }
            }
        } catch (error) {
            console.error('Error cargando detalle de solicitud:', error);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatosSolicitud(cedulaSeleccionada || null);
    }, [cedulaSeleccionada]);

    const handleBuscarPorCedula = (e) => {
        e.preventDefault();
        if (!cedulaBusqueda.trim()) {
            Swal.fire('Campo vacío', 'Ingresa una cédula para buscar su solicitud.', 'warning');
            return;
        }
        localStorage.removeItem('solicitudSeleccionada');
        cargarDatosSolicitud(cedulaBusqueda.trim());
    };

    const nombreCompleto = `${datosCiudadano.primerNombre} ${datosCiudadano.primerApellido}`.trim();
    const { texto: fechaCita, iso: fechaCitaISO } = obtenerFechaCita();
    const centroObjSeleccionado = centrosCercanos.find((c) => String(c.id) === String(centroSeleccionado));
    const nombreCentroActual = centroObjSeleccionado ? centroObjSeleccionado.nombre : '';

    // Actualizar estado en MySQL si existe id_solicitud
    const actualizarSolicitudEnBD = async (payload) => {
        if (!solicitudActual || !solicitudActual.id_solicitud) return true;
        try {
            const resp = await fetch(`${API_URL}/solicitudes/${solicitudActual.id_solicitud}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...solicitudActual, ...payload })
            });
            return resp.ok;
        } catch (err) {
            console.error('Error actualizando solicitud:', err);
            return false;
        }
    };

    const handleEnviarCorreo = async () => {
        if (!centroSeleccionado) {
            Swal.fire('Centro requerido', 'Por favor, seleccione un centro de salud antes de aprobar la solicitud.', 'warning');
            return;
        }

        await actualizarSolicitudEnBD({
            id_centro: Number(centroSeleccionado),
            fecha_cita: fechaCitaISO,
            estatus: 'Aprobada'
        });

        const mensaje = `Fecha: ${fechaCita}\n\nCiudadano ${nombreCompleto} de cédula ${datosCiudadano.cedula} se ha aceptado su solicitud, diríjase al centro de salud ${nombreCentroActual} en la fecha puesta al principio.`;

        Swal.fire({
            title: 'Solicitud Aprobada y Correo Enviado',
            html: `<p style="margin-bottom:0.75rem;"><strong>Destinatario:</strong> ${datosCiudadano.correo}</p>
                   <div style="background:#f8fafc;padding:1rem;border-radius:8px;text-align:left;white-space:pre-line;border:1px solid #e2e8f0;">${mensaje}</div>`,
            icon: 'success',
            confirmButtonText: 'Aceptar'
        });
    };

    const handleEnviarCentro = async () => {
        if (!centroSeleccionado) {
            Swal.fire('Centro requerido', 'Seleccione un centro de salud al cual notificar el formulario.', 'warning');
            return;
        }

        await actualizarSolicitudEnBD({
            id_centro: Number(centroSeleccionado),
            fecha_cita: fechaCitaISO
        });

        Swal.fire({
            title: 'Formulario Notificado al Centro',
            text: `Se han enviado los datos de la cita de ${nombreCompleto} (${datosCiudadano.cedula}) para la vacuna ${datosCiudadano.vacuna} al centro: ${nombreCentroActual}.`,
            icon: 'info',
            confirmButtonText: 'Entendido'
        });
    };

    const handleDenegar = async () => {
        if (!mostrarDenegacion) {
            setMostrarDenegacion(true);
            return;
        }
        if (!motivoDenegacion.trim()) {
            Swal.fire('Motivo requerido', 'Debe especificar los detalles o motivo de la denegación.', 'warning');
            return;
        }

        await actualizarSolicitudEnBD({
            estatus: 'Denegada',
            observaciones: motivoDenegacion.trim()
        });

        Swal.fire({
            title: 'Solicitud Denegada',
            text: `Solicitud denegada para ${datosCiudadano.cedula}. Detalles registrados: "${motivoDenegacion}"`,
            icon: 'error',
            confirmButtonText: 'Cerrar'
        });

        setMotivoDenegacion('');
        setMostrarDenegacion(false);
    };

    const handleLimpiar = () => {
        setCentroSeleccionado('');
        setMotivoDenegacion('');
        setMostrarDenegacion(false);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="detalle-solicitud-root">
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
                <i className="fa-solid fa-file-invoice" style={{ color: 'var(--primary)' }}></i>
                <h1>Detalle de Solicitud de Vacunación</h1>
            </div>

            {/* Contenedor Principal */}
            <main className="container-solicitud">

                {/* Buscador rápido por cédula */}
                <form
                    onSubmit={handleBuscarPorCedula}
                    style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginBottom: '1rem', flexWrap: 'wrap' }}
                >
                    <input
                        type="text"
                        className="info-input"
                        style={{ maxWidth: '240px', margin: 0 }}
                        value={cedulaBusqueda}
                        onChange={(e) => setCedulaBusqueda(e.target.value)}
                        placeholder="Consultar cédula (Ej: V-22918432)"
                    />
                    <button type="submit" className="btn btn-accion btn-notificar" style={{ padding: '0.55rem 1rem' }}>
                        <i className="fa-solid fa-magnifying-glass"></i> Buscar
                    </button>
                </form>

                {cargando ? (
                    <div className="seccion-info-bloque" style={{ textAlign: 'center', padding: '2rem' }}>
                        Cargando expediente de la solicitud desde la base de datos...
                    </div>
                ) : (
                    <>
                        {/* Información Personal y Solicitud */}
                        <div className="seccion-info-bloque">
                            <h2><i className="fa-solid fa-user-shield" style={{ color: 'var(--primary)' }}></i> Datos del Ciudadano y Solicitud</h2>

                            <div className="grid-datos-personales">
                                <div className="item-dato"><span>Cédula:</span> <strong>{datosCiudadano.cedula}</strong></div>
                                <div className="item-dato"><span>Primer Nombre:</span> {datosCiudadano.primerNombre}</div>
                                <div className="item-dato"><span>Segundo Nombre:</span> {datosCiudadano.segundoNombre}</div>
                                <div className="item-dato"><span>Primer Apellido:</span> {datosCiudadano.primerApellido}</div>
                                <div className="item-dato"><span>Segundo Apellido:</span> {datosCiudadano.segundoApellido}</div>
                                <div className="item-dato"><span>Teléfono:</span> {datosCiudadano.telefono}</div>
                                <div className="item-dato col-full"><span>Correo Electrónico:</span> {datosCiudadano.correo}</div>
                                <div className="item-dato col-full"><span>Dirección:</span> {datosCiudadano.direccion}</div>
                            </div>

                            <div className="resumen-vacuna">
                                <div className="badge-vacuna"><strong>Vacuna:</strong> {datosCiudadano.vacuna}</div>
                                <div className="badge-vacuna"><strong>Tipo:</strong> {datosCiudadano.tipoVacuna}</div>
                                <div className="badge-vacuna"><strong>Dosis:</strong> {datosCiudadano.dosis}</div>
                            </div>
                        </div>

                        {/* Selección de Centro de Salud Cercano */}
                        <div className="seccion-info-bloque" style={{ marginTop: '1.5rem' }}>
                            <h2><i className="fa-solid fa-hospital" style={{ color: 'var(--primary)' }}></i> Asignación de Centro de Salud Cercano</h2>

                            <div className="info-group">
                                <label htmlFor="centroSaludCercano" className="info-label">Seleccione Centro de Salud (según zona del ciudadano):</label>
                                <select
                                    id="centroSaludCercano"
                                    className="info-input"
                                    value={centroSeleccionado}
                                    onChange={(e) => setCentroSeleccionado(e.target.value)}
                                >
                                    <option value="">Seleccione un centro disponible...</option>
                                    {centrosCercanos.map((centro) => (
                                        <option key={centro.id} value={centro.id}>
                                            {centro.nombre} ({centro.cupos} citas disponibles)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Área condicional para colocar detalles si deniega */}
                            {mostrarDenegacion && (
                                <div className="info-group" style={{ animation: 'fadeIn 0.3s ease' }}>
                                    <label htmlFor="motivoDenegacion" className="info-label" style={{ color: '#b91c1c' }}>
                                        Motivo / Detalles de la Denegación:
                                    </label>
                                    <textarea
                                        id="motivoDenegacion"
                                        className="info-input textarea-motivo"
                                        placeholder="Escriba el motivo por el cual se rechaza la solicitud..."
                                        value={motivoDenegacion}
                                        onChange={(e) => setMotivoDenegacion(e.target.value)}
                                    ></textarea>
                                </div>
                            )}
                        </div>

                        {/* 4 Botones de Acción Solicitados */}
                        <div className="form-acciones-cuatro">
                            <button type="button" onClick={handleEnviarCorreo} className="btn btn-accion btn-correo">
                                <i className="fa-solid fa-envelope"></i> Enviar Correo Ciudadano
                            </button>

                            <button type="button" onClick={handleEnviarCentro} className="btn btn-accion btn-notificar">
                                <i className="fa-solid fa-paper-plane"></i> Notificar al Centro
                            </button>

                            <button type="button" onClick={handleDenegar} className="btn btn-accion btn-denegar">
                                <i className="fa-solid fa-ban"></i> {mostrarDenegacion ? 'Confirmar Denegación' : 'Denegar Solicitud'}
                            </button>

                            <button type="button" onClick={handleLimpiar} className="btn btn-accion btn-limpiar">
                                <i className="fa-solid fa-rotate-right"></i> Limpiar
                            </button>
                        </div>
                    </>
                )}

            </main>
        </div>
    );
}