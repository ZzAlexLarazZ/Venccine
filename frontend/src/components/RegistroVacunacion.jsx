import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './RegistroVacunacion.css';

const API_URL = 'http://localhost:3000/api';

export default function RegistroVacunacion({ onNavigate }) {
    const hoyISO = new Date().toISOString().split('T')[0];

    const estadoInicial = {
        cedula: '',
        nombrePaciente: '',
        idVacuna: '',
        numeroDosis: '1',
        lote: '',
        fecha: hoyISO,
        centroNombre: '',
        responsable: '',
        observaciones: ''
    };

    const [formData, setFormData] = useState(estadoInicial);
    const [pacienteEncontrado, setPacienteEncontrado] = useState(null);
    const [vacunas, setVacunas] = useState([]);
    const [centros, setCentros] = useState([]);
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const cargarCatalogos = async () => {
            try {
                const [resVacunas, resCentros] = await Promise.allSettled([
                    fetch(`${API_URL}/vacunas`),
                    fetch(`${API_URL}/centros`)
                ]);

                if (resVacunas.status === 'fulfilled' && resVacunas.value.ok) {
                    const dataVac = await resVacunas.value.json();
                    if (Array.isArray(dataVac)) {
                        setVacunas(dataVac);
                        if (dataVac.length > 0) {
                            const primerId = dataVac[0].id_vacunas || dataVac[0].id_vacuna;
                            setFormData((prev) => ({ ...prev, idVacuna: String(primerId) }));
                        }
                    }
                }

                if (resCentros.status === 'fulfilled' && resCentros.value.ok) {
                    const dataCen = await resCentros.value.json();
                    if (Array.isArray(dataCen)) {
                        setCentros(dataCen);
                        if (dataCen.length > 0 && dataCen[0].nombre) {
                            setFormData((prev) => ({ ...prev, centroNombre: dataCen[0].nombre }));
                        }
                    }
                }
            } catch (error) {
                console.error('Error cargando catálogos de vacunación:', error);
            }
        };

        cargarCatalogos();
    }, []);

    const buscarPaciente = async (cedulaRaw) => {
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

            setPacienteEncontrado(persona);
            setFormData((prev) => ({
                ...prev,
                cedula: persona.cedula || cedulaLimpia,
                nombrePaciente: nombreCompleto || prev.nombrePaciente
            }));

            return persona;
        } catch (error) {
            console.error('Error buscando paciente:', error);
            return null;
        }
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (id === 'cedula') {
            setPacienteEncontrado(null);
        }
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData({
            ...estadoInicial,
            idVacuna: vacunas.length > 0 ? String(vacunas[0].id_vacunas || vacunas[0].id_vacuna) : '',
            centroNombre: centros.length > 0 ? centros[0].nombre : ''
        });
        setPacienteEncontrado(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGuardando(true);

        try {
            const persona = pacienteEncontrado || (await buscarPaciente(formData.cedula));
            if (!persona || !persona.id_persona) {
                Swal.fire(
                    'Paciente no registrado',
                    `No se encontró ningún paciente con la cédula "${formData.cedula.trim()}". Regístralo primero en "Nuevo Paciente".`,
                    'warning'
                );
                setGuardando(false);
                return;
            }

            const vacunaObj = vacunas.find(
                (v) => String(v.id_vacunas || v.id_vacuna) === String(formData.idVacuna)
            );
            if (!vacunaObj) {
                Swal.fire('Vacuna requerida', 'Selecciona una vacuna válida de la lista.', 'warning');
                setGuardando(false);
                return;
            }

            const centroObj = centros.find(
                (c) => c.nombre.trim().toLowerCase() === formData.centroNombre.trim().toLowerCase()
            ) || centros[0];

            if (!centroObj || !centroObj.id_centro) {
                Swal.fire(
                    'Centro no válido',
                    'Selecciona un centro de salud registrado en la base de datos.',
                    'warning'
                );
                setGuardando(false);
                return;
            }

            const idVacunaReal = Number(vacunaObj.id_vacunas || vacunaObj.id_vacuna);
            const nombreVacunaReal = vacunaObj.nombre || vacunaObj.nombre_vacuna;

            const payload = {
                id_persona: Number(persona.id_persona),
                id_vacunas: idVacunaReal,
                numero_dosis: Number(formData.numeroDosis) || 1,
                vacuna_aplicada: nombreVacunaReal,
                lote: formData.lote.trim(),
                fecha: formData.fecha,
                id_centro: Number(centroObj.id_centro),
                responsable: formData.responsable.trim() || null,
                observaciones: formData.observaciones.trim() || null
            };

            const respuesta = await fetch(`${API_URL}/dosis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.error || errData.mensaje || 'Error al registrar la dosis');
            }

            await Swal.fire({
                title: '¡Dosis Registrada!',
                text: `Se registró la dosis #${payload.numero_dosis} de ${nombreVacunaReal} para ${formData.nombrePaciente}.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
        } catch (error) {
            Swal.fire('Error al registrar dosis', error.message, 'error');
        } finally {
            setGuardando(false);
        }
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) onNavigate(vista);
    };

    return (
        <div className="registro-vacunacion-root">
            {/* Cabecera Institucional */}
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
                <a href="#vacunacion" onClick={(e) => irA(e, 'registro-vacunacion.html')} className="activo">Registrar Dosis</a>
                <a href="#detalle" onClick={(e) => irA(e, 'detalle-certificado.html')}>Detalle Certificado</a>
                <a href="#centros" onClick={(e) => irA(e, 'registro-centro.html')}>Centros de Salud</a>
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')}>Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            <div className="titulo">
                <h1>Registro de Aplicación de Vacuna</h1>
            </div>

            <main className="container">
                <form onSubmit={handleSubmit}>
                    {/* Datos del Paciente */}
                    <h2><i className="fa-solid fa-user-check" style={{ color: 'var(--primary)' }}></i> Identificación del Paciente</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="cedula" className="info-label">Cédula de Identidad</label>
                            <input
                                type="text"
                                id="cedula"
                                className="info-input"
                                value={formData.cedula}
                                onChange={handleChange}
                                onBlur={(e) => buscarPaciente(e.target.value)}
                                placeholder="Ej: V-29841205"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="nombrePaciente" className="info-label">Nombre del Paciente</label>
                            <input
                                type="text"
                                id="nombrePaciente"
                                className="info-input"
                                value={formData.nombrePaciente}
                                onChange={handleChange}
                                placeholder="Se autocompleta al ingresar la cédula"
                                required
                            />
                        </div>
                    </div>

                    {/* Datos del Biológico */}
                    <h2 style={{ marginTop: '1.5rem' }}><i className="fa-solid fa-syringe" style={{ color: 'var(--primary)' }}></i> Detalles del Biológico</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="idVacuna" className="info-label">Vacuna / Biológico</label>
                            <select
                                id="idVacuna"
                                className="info-input"
                                value={formData.idVacuna}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Seleccione la vacuna...</option>
                                {vacunas.map((v) => {
                                    const idVal = v.id_vacunas || v.id_vacuna;
                                    return (
                                        <option key={idVal} value={idVal}>
                                            {v.nombre || v.nombre_vacuna}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        <div className="info-group">
                            <label htmlFor="numeroDosis" className="info-label">Número de Dosis</label>
                            <select
                                id="numeroDosis"
                                className="info-input"
                                value={formData.numeroDosis}
                                onChange={handleChange}
                                required
                            >
                                <option value="1">1ra Dosis</option>
                                <option value="2">2da Dosis</option>
                                <option value="3">3ra Dosis</option>
                                <option value="4">Refuerzo (4ta Dosis)</option>
                            </select>
                        </div>

                        <div className="info-group">
                            <label htmlFor="lote" className="info-label">Número de Lote</label>
                            <input
                                type="text"
                                id="lote"
                                className="info-input"
                                value={formData.lote}
                                onChange={handleChange}
                                placeholder="Ej: LOTE-ENV-1000"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="fecha" className="info-label">Fecha de Aplicación</label>
                            <input
                                type="date"
                                id="fecha"
                                className="info-input"
                                value={formData.fecha}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Punto de Atención y Responsables */}
                    <h2 style={{ marginTop: '1.5rem' }}><i className="fa-solid fa-hospital-user" style={{ color: 'var(--primary)' }}></i> Punto de Atención y Responsables</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="centroNombre" className="info-label">Centro de Salud Aplicador</label>
                            <input
                                type="text"
                                id="centroNombre"
                                list="lista-centros-dosis"
                                className="info-input"
                                value={formData.centroNombre}
                                onChange={handleChange}
                                placeholder="Seleccione o escriba el centro..."
                                required
                            />
                            <datalist id="lista-centros-dosis">
                                {centros.map((c) => (
                                    <option key={c.id_centro} value={c.nombre} />
                                ))}
                            </datalist>
                        </div>

                        <div className="info-group">
                            <label htmlFor="responsable" className="info-label">Personal Responsable (Enfermero/a)</label>
                            <input
                                type="text"
                                id="responsable"
                                className="info-input"
                                value={formData.responsable}
                                onChange={handleChange}
                                placeholder="Ej: Lic. Eloyna Blanco"
                                required
                            />
                        </div>
                    </div>

                    <div className="info-group">
                        <label htmlFor="observaciones" className="info-label">Observaciones o Reacciones Inmediatas</label>
                        <textarea
                            id="observaciones"
                            className="info-textarea"
                            value={formData.observaciones}
                            onChange={handleChange}
                            placeholder="Sin reacciones adversas inmediatas..."
                        ></textarea>
                    </div>

                    <div className="form-acciones">
                        <button type="button" onClick={handleReset} className="btn btn-limpiar">Restablecer</button>
                        <button type="submit" className="btn btn-enviar" disabled={guardando}>
                            <i className="fa-solid fa-check"></i> {guardando ? 'Registrando...' : 'Registrar Vacunación'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}