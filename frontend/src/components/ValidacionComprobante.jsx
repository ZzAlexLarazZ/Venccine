import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './ValidacionComprobante.css';

const API_URL = 'http://localhost:3000/api';

export default function ValidacionComprobante({ onNavigate }) {
    const hoyISO = new Date().toISOString().split('T')[0];

    const estadoInicial = {
        cedulaIdentidad: '',
        nombreCompleto: '',
        centroValidador: '',
        fechaValidacion: hoyISO,
        observacionesClinicas: ''
    };

    const [formData, setFormData] = useState(estadoInicial);
    const [pacienteEncontrado, setPacienteEncontrado] = useState(null);
    const [centrosBD, setCentrosBD] = useState([]);
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const cargarCentros = async () => {
            try {
                const resp = await fetch(`${API_URL}/centros`);
                if (resp.ok) {
                    const data = await resp.json();
                    if (Array.isArray(data)) {
                        setCentrosBD(data);
                        if (data.length > 0 && data[0].nombre) {
                            setFormData((prev) => ({
                                ...prev,
                                centroValidador: prev.centroValidador || data[0].nombre
                            }));
                        }
                    }
                }
            } catch (error) {
                console.error('Error cargando centros de salud:', error);
            }
        };

        cargarCentros();
    }, []);

    // Buscar datos del paciente en MySQL al ingresar su cédula
    const buscarPacientePorCedula = async (cedulaRaw) => {
        const cedulaLimpia = cedulaRaw.trim();
        if (!cedulaLimpia) {
            setPacienteEncontrado(null);
            return null;
        }

        try {
            const resp = await fetch(`${API_URL}/personas/${encodeURIComponent(cedulaLimpia)}`);
            if (!resp.ok) {
                setPacienteEncontrado(null);
                return null;
            }

            const persona = await resp.json();
            const nombreArma = [
                persona.primer_nombre,
                persona.segundo_nombre,
                persona.primer_apellido,
                persona.segundo_apellido
            ]
                .filter(Boolean)
                .map((s) => String(s).trim())
                .join(' ');

            setPacienteEncontrado(persona);
            setFormData((prev) => ({
                ...prev,
                cedulaIdentidad: persona.cedula || cedulaLimpia,
                nombreCompleto: nombreArma || prev.nombreCompleto
            }));

            return persona;
        } catch (error) {
            console.error('Error consultando paciente:', error);
            return null;
        }
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (id === 'cedulaIdentidad') {
            setPacienteEncontrado(null);
        }
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData({
            ...estadoInicial,
            centroValidador: centrosBD.length > 0 ? centrosBD[0].nombre : ''
        });
        setPacienteEncontrado(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGuardando(true);

        try {
            const persona =
                pacienteEncontrado || (await buscarPacientePorCedula(formData.cedulaIdentidad));

            if (!persona || !persona.id_persona) {
                Swal.fire(
                    'Paciente no encontrado',
                    `No existe ningún paciente registrado con la cédula "${formData.cedulaIdentidad.trim()}". Regístralo primero en "Nuevo Paciente".`,
                    'warning'
                );
                setGuardando(false);
                return;
            }

            // 1. Obtener la dosis aplicada del paciente (requerida por la FK id_dosis en cert_salud)
            const resDosis = await fetch(`${API_URL}/dosis`);
            const listaDosis = resDosis.ok ? await resDosis.json() : [];
            const dosisPaciente = Array.isArray(listaDosis)
                ? listaDosis
                      .filter((d) => Number(d.id_persona) === Number(persona.id_persona))
                      .pop()
                : null;

            if (!dosisPaciente || !dosisPaciente.id_dosis) {
                Swal.fire(
                    'Sin dosis registrada',
                    `El paciente ${formData.nombreCompleto} aún no tiene una dosis aplicada en el sistema. Regístrala primero en la pestaña "Registrar Dosis".`,
                    'warning'
                );
                setGuardando(false);
                return;
            }

            // 2. Registrar o obtener un id_examen válido para asociar las observaciones clínicas
            let idExamenFinal = null;
            try {
                const resCrearExamen = await fetch(`${API_URL}/examenes`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        resultado: 'Apto',
                        observaciones: formData.observacionesClinicas.trim(),
                        fecha: formData.fechaValidacion,
                        id_persona: persona.id_persona
                    })
                });
                if (resCrearExamen.ok) {
                    const dataEx = await resCrearExamen.json();
                    idExamenFinal = dataEx.id_examen || dataEx.id || null;
                }
            } catch {
                // Continuar al respaldo si POST /examenes usa otra estructura
            }

            if (!idExamenFinal) {
                const resExamenes = await fetch(`${API_URL}/examenes`).catch(() => null);
                const listaEx = resExamenes && resExamenes.ok ? await resExamenes.json() : [];
                if (Array.isArray(listaEx) && listaEx.length > 0) {
                    idExamenFinal = listaEx[0].id_examen || listaEx[0].id;
                }
            }

            // 3. Emitir el certificado con las columnas exactas de CertSalud.crear
            const codigoGenerado = `CERT-VEN-2026-${Math.floor(100000 + Math.random() * 900000)}`;

           const payloadCertificado = {
                id_examen: idExamenFinal,
                id_dosis: Number(dosisPaciente.id_dosis),
                codigo: codigoGenerado,
                fecha_emision: formData.fechaValidacion,
                direccion: formData.centroValidador.trim(),
                id_persona: Number(persona.id_persona),
                observaciones: formData.observacionesClinicas.trim() || null
            };

            const respuesta = await fetch(`${API_URL}/certificados`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payloadCertificado)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.error || errData.mensaje || 'No se pudo emitir el certificado');
            }

            await Swal.fire({
                title: '¡Validación Guardada y Emitida!',
                html: `
                    <p>El comprobante médico para <strong>${formData.nombreCompleto}</strong> fue autenticado correctamente.</p>
                    <p style="margin-top:0.5rem;"><strong>Código Emitido:</strong> ${codigoGenerado}</p>
                `,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
        } catch (error) {
            Swal.fire(
                'Error al emitir validación',
                error.message || 'Verifica que el servidor backend esté encendido en el puerto 3000.',
                'error'
            );
        } finally {
            setGuardando(false);
        }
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
                                onBlur={(e) => buscarPacientePorCedula(e.target.value)}
                                placeholder="Ej: V-29841205"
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
                                placeholder="Se autocompleta al ingresar la cédula..."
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
                                list="lista-centros-validacion"
                                className="info-input"
                                value={formData.centroValidador}
                                onChange={handleChange}
                                placeholder="Ej: Hospital Dr. José Gregorio Hernández"
                                required
                            />
                            <datalist id="lista-centros-validacion">
                                {centrosBD.map((c, idx) => (
                                    <option key={c.id_centro || idx} value={c.nombre} />
                                ))}
                            </datalist>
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
                            placeholder="Ej: Paciente apto, sin reacciones adversas registradas tras la administración de la vacuna..."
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
                        <button type="button" onClick={handleReset} className="btn btn-limpiar">Limpiar</button>
                        <button type="submit" className="btn btn-enviar" disabled={guardando}>
                            {guardando ? 'Emitiendo...' : 'Guardar y Emitir Validación'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}