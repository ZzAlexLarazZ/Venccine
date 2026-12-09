import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './Solicitudes.css';

const API_URL = 'http://localhost:3000/api';

const vacunasRespaldo = [
    'Toxoide Tetánico (Refuerzo)',
    'Fiebre Amarilla (Dosis Única)',
    'COVID-19 (Dosis de Refuerzo)',
    'Hepatitis B (Segunda Dosis)',
    'Influenza Estacional',
    'Pentavalente'
];

export default function Solicitudes({ onNavigate }) {
    const estadoInicial = {
        cedulaPaciente: '',
        nombrePaciente: '',
        direccionPaciente: '',
        telefonoPaciente: '',
        correoPaciente: '',
        vacunaSolicitada: ''
    };

    const [formData, setFormData] = useState(estadoInicial);
    const [pacienteEncontrado, setPacienteEncontrado] = useState(null);
    const [vacunasBD, setVacunasBD] = useState([]);
    const [direccionesBD, setDireccionesBD] = useState([]);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        const cargarCatalogos = async () => {
            try {
                const [resVac, resDirs] = await Promise.allSettled([
                    fetch(`${API_URL}/vacunas`),
                    fetch(`${API_URL}/direcciones`)
                ]);

                if (resVac.status === 'fulfilled' && resVac.value.ok) {
                    const dataVac = await resVac.value.json();
                    if (Array.isArray(dataVac) && dataVac.length > 0) {
                        setVacunasBD(dataVac);
                    }
                }

                if (resDirs.status === 'fulfilled' && resDirs.value.ok) {
                    const dataDirs = await resDirs.value.json();
                    if (Array.isArray(dataDirs)) {
                        setDireccionesBD(dataDirs);
                    }
                }
            } catch (error) {
                console.error('Error cargando catálogos de solicitudes:', error);
            }
        };

        cargarCatalogos();
    }, []);

    // Buscar datos del ciudadano si ya existe en la base de datos
    const buscarCiudadanoPorCedula = async (cedulaRaw) => {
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
            const nombreCompleto = [
                persona.primer_nombre,
                persona.segundo_nombre,
                persona.primer_apellido,
                persona.segundo_apellido
            ]
                .filter(Boolean)
                .map((s) => String(s).trim())
                .join(' ');

            const dirObj = direccionesBD.find(
                (d) => d.id_persona === persona.id_persona || d.id_direccion === persona.id_direccion
            );
            const textoDir = dirObj
                ? [dirObj.estado, dirObj.municipio, dirObj.parroquia, dirObj.sector || dirObj.referencia]
                      .filter(Boolean)
                      .join(', ')
                : '';

            setPacienteEncontrado(persona);
            setFormData((prev) => ({
                ...prev,
                cedulaPaciente: persona.cedula || cedulaLimpia,
                nombrePaciente: nombreCompleto || prev.nombrePaciente,
                direccionPaciente: textoDir || prev.direccionPaciente,
                telefonoPaciente: persona.telefono || prev.telefonoPaciente,
                correoPaciente: persona.correo || prev.correoPaciente
            }));

            return persona;
        } catch (error) {
            console.error('Error consultando ciudadano:', error);
            return null;
        }
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (id === 'cedulaPaciente') {
            setPacienteEncontrado(null);
        }
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData(estadoInicial);
        setPacienteEncontrado(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setEnviando(true);

        try {
            const cedulaCruda = formData.cedulaPaciente.trim().toUpperCase();
            const cedulaFormateada = /^[VEP]-/.test(cedulaCruda)
                ? cedulaCruda
                : `V-${cedulaCruda.replace(/^[VEP]-?/, '')}`;

            let persona =
                pacienteEncontrado || (await buscarCiudadanoPorCedula(cedulaFormateada));

            // Si el ciudadano aún no existe en la tabla persona, lo registramos primero para obtener su id_persona
            if (!persona || !persona.id_persona) {
                const partesNombre = formData.nombrePaciente.trim().split(/\s+/);
                const primerNombre = partesNombre[0] || 'Ciudadano';
                const segundoNombre = partesNombre.length > 2 ? partesNombre[1] : null;
                const primerApellido =
                    partesNombre.length > 2
                        ? partesNombre[2]
                        : partesNombre[1] || 'Registrado';
                const segundoApellido =
                    partesNombre.length > 3 ? partesNombre.slice(3).join(' ') : null;

                const resCrearPersona = await fetch(`${API_URL}/personas`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        tipo_documento: cedulaFormateada.charAt(0),
                        cedula: cedulaFormateada,
                        primer_nombre: primerNombre,
                        segundo_nombre: segundoNombre,
                        primer_apellido: primerApellido,
                        segundo_apellido: segundoApellido,
                        telefono: formData.telefonoPaciente.trim(),
                        correo: formData.correoPaciente.trim()
                    })
                });

                if (resCrearPersona.ok) {
                    const creada = await resCrearPersona.json();
                    persona = creada.id_persona
                        ? creada
                        : await buscarCiudadanoPorCedula(cedulaFormateada);
                }
            }

            const vacunaObj = vacunasBD.find((v) => {
                const nom = (v.nombre || v.nombre_vacuna || '').toLowerCase();
                return (
                    String(v.id_vacuna) === String(formData.vacunaSolicitada) ||
                    nom === formData.vacunaSolicitada.trim().toLowerCase()
                );
            });

            const nombreVacunaFinal = vacunaObj
                ? vacunaObj.nombre || vacunaObj.nombre_vacuna
                : formData.vacunaSolicitada;

            const payload = {
                id_persona: persona ? persona.id_persona : null,
                cedula: cedulaFormateada,
                nombre_paciente: formData.nombrePaciente.trim(),
                direccion: formData.direccionPaciente.trim(),
                telefono: formData.telefonoPaciente.trim(),
                correo: formData.correoPaciente.trim(),
                id_vacuna: vacunaObj ? vacunaObj.id_vacuna : null,
                nombre_vacuna: nombreVacunaFinal,
                fecha_solicitud: new Date().toISOString().split('T')[0],
                estatus: 'Pendiente'
            };

            const respuesta = await fetch(`${API_URL}/solicitudes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.mensaje || errData.error || 'No se pudo enviar la solicitud');
            }

            await Swal.fire({
                title: '¡Solicitud Enviada!',
                text: `La solicitud de vacunación (${nombreVacunaFinal}) para ${formData.nombrePaciente} quedó registrada en estado Pendiente.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
        } catch (error) {
            Swal.fire(
                'Error al enviar solicitud',
                error.message || 'Verifica que el servidor backend esté encendido en el puerto 3000.',
                'error'
            );
        } finally {
            setEnviando(false);
        }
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
                            onBlur={(e) => buscarCiudadanoPorCedula(e.target.value)}
                            placeholder="Ej: V-22918432"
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
                            {vacunasBD.length > 0
                                ? vacunasBD.map((v, idx) => {
                                      const nombre = v.nombre || v.nombre_vacuna;
                                      return (
                                          <option key={v.id_vacuna || idx} value={nombre}>
                                              {nombre}
                                          </option>
                                      );
                                  })
                                : vacunasRespaldo.map((nombre, idx) => (
                                      <option key={idx} value={nombre}>
                                          {nombre}
                                      </option>
                                  ))}
                        </select>
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-acciones">
                        <button type="button" onClick={handleReset} className="btn btn-limpiar">Limpiar</button>
                        <button type="submit" className="btn btn-enviar" disabled={enviando}>
                            {enviando ? 'Enviando...' : 'Enviar Solicitud'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}