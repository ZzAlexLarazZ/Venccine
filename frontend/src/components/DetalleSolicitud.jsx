import React, { useState } from 'react';
import './DetalleSolicitud.css';

export default function DetalleSolicitud({ onNavigate, cedulaSeleccionada = "V-26451892" }) {

    // Datos del ciudadano solicitante (simulados según la cédula)
    const [datosCiudadano] = useState({
        cedula: cedulaSeleccionada,
        primerNombre: 'Carlos',
        segundoNombre: 'Eduardo',
        primerApellido: 'Mendoza',
        segundoApellido: 'Silva',
        direccion: 'Distrito Capital, Mun. Libertador, Parroquia Altagracia',
        telefono: '+58 414-5551234',
        correo: 'carlos.mendoza@gmail.com',
        vacuna: 'Fiebre Amarilla',
        tipoVacuna: 'Virus Atenuado',
        dosis: '1ra Dosis'
    });

    // Centros de salud cercanos a su parroquia con sus citas disponibles
    const centrosCercanos = [
        { id: 1, nombre: 'Hospital J.M. de los Ríos (Altagracia)', cupos: 14 },
        { id: 2, nombre: 'Ambulatorio Dr. Carlos Arvelo (Candelaria)', cupos: 8 },
        { id: 3, nombre: 'Centro Clínico Popular La Pastora', cupos: 22 }
    ];

    // Cálculo de la fecha actual + 5 días
    const obtenerFechaCita = () => {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + 5);
        return fecha.toLocaleDateString('es-ES', { year: 'numeric', month: '2-digit', day: '2-digit' });
    };

    const [centroSeleccionado, setCentroSeleccionado] = useState('');
    const [motivoDenegacion, setMotivoDenegacion] = useState('');
    const [mostrarDenegacion, setMostrarDenegacion] = useState(false);

    // Mensaje por defecto para el correo
    const nombreCompleto = `${datosCiudadano.primerNombre} ${datosCiudadano.primerApellido}`;
    const fechaCita = obtenerFechaCita();

    const handleEnviarCorreo = () => {
        if (!centroSeleccionado) {
            alert('¡Por favor, seleccione un centro de salud antes de aprobar la solicitud!');
            return;
        }
        const mensaje = `Fecha: ${fechaCita}\n\nCiudadano ${nombreCompleto} de cédula ${datosCiudadano.cedula} se ha aceptado su solicitud, diríjase al centro de salud ${centroSeleccionado} en la fecha puesta al principio.`;
        alert(`[CORREO ENVIADO A: ${datosCiudadano.correo}]\n\n${mensaje}`);
    };

    const handleEnviarCentro = () => {
        if (!centroSeleccionado) {
            alert('¡Seleccione un centro de salud al cual notificar el formulario!');
            return;
        }
        alert(`[FORMULARIO NOTIFICADO AL CENTRO]\nSe han enviado los datos de la cita de ${nombreCompleto} (${datosCiudadano.cedula}) para la vacuna ${datosCiudadano.vacuna} al centro: ${centroSeleccionado}.`);
    };

    const handleDenegar = () => {
        if (!mostrarDenegacion) {
            setMostrarDenegacion(true);
            return;
        }
        if (!motivoDenegacion.trim()) {
            alert('Debe especificar los detalles o motivo de la denegación.');
            return;
        }
        alert(`Solicitud denegada para ${datosCiudadano.cedula}.\nDetalles registrados: "${motivoDenegacion}"`);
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
                                <option key={centro.id} value={centro.nombre}>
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

            </main>
        </div>
    );
}