import React, { useState } from 'react';
import './RegistroPaciente.css';

export default function RegistroPaciente({ onNavigate }) {
    // Estado para los campos del formulario de nuevo paciente
    const [formData, setFormData] = useState({
        tipoDoc: 'V',
        cedula: '',
        nombres: '',
        apellidos: '',
        fechaNacimiento: '',
        genero: '',
        telefono: '',
        email: '',
        tipoSangre: 'O+',
        tutorLegal: '',
        alergias: ''
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Paciente ${formData.nombres} ${formData.apellidos} registrado exitosamente!`);
    };

    // Función para manejar la navegación sin recargar la página
    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="registro-paciente-root">
            {/* Cabecera Institucional Unificada */}
            <header className="teta">
                <i className="fa-solid fa-pills izq"></i>
                <h1>Venccine</h1>
                <div className="subtitulo-sistema">Instituto de Vacunación Nacional</div>
                <i className="fa-solid fa-pills der"></i>
            </header>

            {/* Barra de Navegación Global Actualizada con onNavigate */}
            <nav className="navbar-global">
                <a href="#certificados" onClick={(e) => irA(e, 'certificados-publicos.html')}>Certificados Públicos</a>
                <a href="#paciente" onClick={(e) => irA(e, 'registro-paciente.html')} className="activo">Nuevo Paciente</a>
                <a href="#vacunacion" onClick={(e) => irA(e, 'registro-vacunacion.html')}>Registrar Dosis</a>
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
                        <h2><i className="fa-solid fa-user-plus" style={{ color: 'var(--primary)' }}></i> Registro de Nuevo Paciente</h2>
                        <p>Ingresa la información personal y antecedentes médicos básicos del paciente para su incorporación al sistema nacional.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid-formulario">

                            {/* Tipo y Número de Documento */}
                            <div className="grupo-campo">
                                <label htmlFor="tipoDoc">Tipo de Documento</label>
                                <select id="tipoDoc" value={formData.tipoDoc} onChange={handleChange} required>
                                    <option value="V">Venezolano (V)</option>
                                    <option value="E">Extranjero (E)</option>
                                    <option value="P">Pasaporte (P)</option>
                                </select>
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="cedula">Cédula de Identidad / ID</label>
                                <input
                                    type="text"
                                    id="cedula"
                                    value={formData.cedula}
                                    onChange={handleChange}
                                    placeholder="Ej: 33300072"
                                    required
                                />
                            </div>

                            {/* Nombres y Apellidos */}
                            <div className="grupo-campo">
                                <label htmlFor="nombres">Nombres</label>
                                <input
                                    type="text"
                                    id="nombres"
                                    value={formData.nombres}
                                    onChange={handleChange}
                                    placeholder="Ej: María Valentina"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="apellidos">Apellidos</label>
                                <input
                                    type="text"
                                    id="apellidos"
                                    value={formData.apellidos}
                                    onChange={handleChange}
                                    placeholder="Ej: Gómez Rivas"
                                    required
                                />
                            </div>

                            {/* Fecha de Nacimiento y Género */}
                            <div className="grupo-campo">
                                <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
                                <input
                                    type="date"
                                    id="fechaNacimiento"
                                    value={formData.fechaNacimiento}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="genero">Género</label>
                                <select id="genero" value={formData.genero} onChange={handleChange} required>
                                    <option value="">Seleccione una opción...</option>
                                    <option value="Femenino">Femenino</option>
                                    <option value="Masculino">Masculino</option>
                                    <option value="Otro">Otro</option>
                                </select>
                            </div>

                            {/* Teléfono y Correo */}
                            <div className="grupo-campo">
                                <label htmlFor="telefono">Teléfono de Contacto</label>
                                <input
                                    type="tel"
                                    id="telefono"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    placeholder="Ej: 0414-1234567"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="email">Correo Electrónico</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="paciente@correo.com"
                                />
                            </div>

                            {/* Grupo Sanguíneo */}
                            <div className="grupo-campo">
                                <label htmlFor="tipoSangre">Grupo Sanguíneo</label>
                                <select id="tipoSangre" value={formData.tipoSangre} onChange={handleChange}>
                                    <option value="O+">O Positivo (O+)</option>
                                    <option value="O-">O Negativo (O-)</option>
                                    <option value="A+">A Positivo (A+)</option>
                                    <option value="A-">A Negativo (A-)</option>
                                    <option value="B+">B Positivo (B+)</option>
                                    <option value="B-">B Negativo (B-)</option>
                                    <option value="AB+">AB Positivo (AB+)</option>
                                    <option value="AB-">AB Negativo (AB-)</option>
                                </select>
                            </div>

                            {/* Tutor Legal */}
                            <div className="grupo-campo">
                                <label htmlFor="tutorLegal">Tutor Legal (Opcional)</label>
                                <input
                                    type="text"
                                    id="tutorLegal"
                                    value={formData.tutorLegal}
                                    onChange={handleChange}
                                    placeholder="Ej: Carmen Rivas (Madre) o 'No posee'"
                                />
                            </div>

                            {/* Campo ancho completo: Antecedentes o Alergias */}
                            <div className="grupo-campo col-completa">
                                <label htmlFor="alergias">Alergias o Condiciones Médicas Conocidas</label>
                                <textarea
                                    id="alergias"
                                    value={formData.alergias}
                                    onChange={handleChange}
                                    placeholder="Indicar si es alérgico a la penicilina, asmático, diabético, etc. Si no presenta, dejar en blanco."
                                ></textarea>
                            </div>

                        </div>

                        {/* Botones de Acción */}
                        <div className="form-acciones">
                            <button type="reset" className="btn btn-cancelar">Limpiar</button>
                            <button type="submit" className="btn btn-primario">
                                <i className="fa-solid fa-floppy-disk"></i> Registrar Paciente
                            </button>
                        </div>
                    </form>

                </div>
            </main>
        </div>
    );
}