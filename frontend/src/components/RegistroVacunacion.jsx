import React, { useState } from 'react';
import './RegistroVacunacion.css';

export default function RegistroVacunacion({ onNavigate }) {
    const initialState = {
        cedulaPaciente: '',
        nombrePaciente: '',
        nombreVacuna: '',
        dosis: '1ra Dosis',
        loteVacuna: '',
        fechaAplicacion: '',
        centroSalud: '',
        vacunador: '',
        observacionesVacuna: ''
    };

    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData(initialState);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Dosis de ${formData.nombreVacuna} (${formData.dosis}) registrada exitosamente para ${formData.nombrePaciente}!`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="registro-vacunacion-root">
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

            {/* Contenedor Principal del Formulario */}
            <main className="contenedor seccion-formulario">
                <div className="tarjeta-form">

                    <div className="form-header">
                        <h2><i className="fa-solid fa-syringe" style={{ color: 'var(--primary)' }}></i> Registro de Dosis de Vacunación</h2>
                        <p>Asigna la aplicación de una vacuna a un paciente registrado en el sistema nacional.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* 1. Datos del Paciente */}
                        <div className="subtitulo-seccion">Datos del Paciente</div>
                        <div className="grid-formulario">
                            <div className="grupo-campo">
                                <label htmlFor="cedulaPaciente">Cédula de Identidad</label>
                                <input
                                    type="text"
                                    id="cedulaPaciente"
                                    value={formData.cedulaPaciente}
                                    onChange={handleChange}
                                    placeholder="Ej: V-28123456"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="nombrePaciente">Nombre y Apellido del Paciente</label>
                                <input
                                    type="text"
                                    id="nombrePaciente"
                                    value={formData.nombrePaciente}
                                    onChange={handleChange}
                                    placeholder="Ej: Juan Pérez"
                                    required
                                />
                            </div>
                        </div>

                        {/* 2. Información del Biológico */}
                        <div className="subtitulo-seccion">Detalles del Biológico / Vacuna</div>
                        <div className="grid-formulario">
                            <div className="grupo-campo">
                                <label htmlFor="nombreVacuna">Vacuna Aplicada</label>
                                <select
                                    id="nombreVacuna"
                                    value={formData.nombreVacuna}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione una vacuna...</option>
                                    <option value="COVID-19">COVID-19</option>
                                    <option value="Fiebre Amarilla">Fiebre Amarilla</option>
                                    <option value="Hepatitis B">Hepatitis B</option>
                                    <option value="Toxoide Tetánico">Toxoide Tetánico</option>
                                    <option value="Influenza Estacional">Influenza Estacional</option>
                                    <option value="Polio">Poliomielitis (IPV)</option>
                                    <option value="Pentavalente">Pentavalente</option>
                                    <option value="BCG">BCG (Tuberculosis)</option>
                                </select>
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="dosis">Número de Dosis</label>
                                <select
                                    id="dosis"
                                    value={formData.dosis}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="1ra Dosis">1ra Dosis</option>
                                    <option value="2da Dosis">2da Dosis</option>
                                    <option value="3ra Dosis">3ra Dosis</option>
                                    <option value="Dosis de Refuerzo">Dosis de Refuerzo</option>
                                    <option value="Dosis Única">Dosis Única</option>
                                </select>
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="loteVacuna">Número de Lote</label>
                                <input
                                    type="text"
                                    id="loteVacuna"
                                    value={formData.loteVacuna}
                                    onChange={handleChange}
                                    placeholder="Ej: LT-94820-B"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="fechaAplicacion">Fecha de Aplicación</label>
                                <input
                                    type="date"
                                    id="fechaAplicacion"
                                    value={formData.fechaAplicacion}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* 3. Centro de Salud y Personal Responsable */}
                        <div className="subtitulo-seccion">Punto de Atención y Responsables</div>
                        <div className="grid-formulario">
                            <div className="grupo-campo">
                                <label htmlFor="centroSalud">Centro de Salud Aplicador</label>
                                <input
                                    type="text"
                                    id="centroSalud"
                                    value={formData.centroSalud}
                                    onChange={handleChange}
                                    placeholder="Ej: Centro Clínico Fénix Salud"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="vacunador">Personal Responsable (Enfermero/a)</label>
                                <input
                                    type="text"
                                    id="vacunador"
                                    value={formData.vacunador}
                                    onChange={handleChange}
                                    placeholder="Ej: Lic. Elena Morales"
                                    required
                                />
                            </div>

                            <div className="grupo-campo col-completa">
                                <label htmlFor="observacionesVacuna">Observaciones o Reacciones Inmediatas</label>
                                <textarea
                                    id="observacionesVacuna"
                                    value={formData.observacionesVacuna}
                                    onChange={handleChange}
                                    placeholder="Indicar si hubo alguna reacción adversa tras la administración o nota para el siguiente refuerzo."
                                ></textarea>
                            </div>
                        </div>

                        {/* Botones de Acción */}
                        <div className="form-acciones">
                            <button type="button" onClick={handleReset} className="btn btn-cancelar">Restablecer</button>
                            <button type="submit" className="btn btn-primario">
                                <i className="fa-solid fa-check"></i> Registrar Vacunación
                            </button>
                        </div>

                    </form>

                </div>
            </main>
        </div>
    );
}