import React, { useState } from 'react';
import Swal from 'sweetalert2';
import './RegistroPaciente.css';

const API_URL = 'http://localhost:3000/api';

const estadoInicial = {
    tipoDoc: 'V',
    cedula: '',
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: '',
    fechaNacimiento: '',
    genero: '',
    telefono: '',
    email: '',
    tipoSangre: 'O+',
    tutorLegal: '',
    direccion: '',
    alergias: '',
    afecciones: ''
};

export default function RegistroPaciente({ onNavigate }) {
    const [formData, setFormData] = useState(estadoInicial);
    const [guardando, setGuardando] = useState(false);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData(estadoInicial);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGuardando(true);

        try {
            // Asegurar formato estándar de cédula (Ej: V-33300072)
            const cedulaCruda = formData.cedula.trim().toUpperCase();
            const cedulaFormateada = /^[VEP]-/.test(cedulaCruda)
                ? cedulaCruda
                : `${formData.tipoDoc}-${cedulaCruda.replace(/^[VEP]-?/, '')}`;

            const payload = {
                tipo_documento: formData.tipoDoc,
                cedula: cedulaFormateada,
                primer_nombre: formData.primerNombre.trim(),
                segundo_nombre: formData.segundoNombre.trim() || null,
                primer_apellido: formData.primerApellido.trim(),
                segundo_apellido: formData.segundoApellido.trim() || null,
                fecha_nacimiento: formData.fechaNacimiento,
                genero: formData.genero.toLowerCase(),
                telefono: formData.telefono.trim(),
                correo: formData.email.trim() || null,
                grupo_sanguineo: formData.tipoSangre.toLowerCase(),
                tutor_legal: formData.tutorLegal.trim() || 'No posee',
                direccion: formData.direccion.trim() || null,
                alergias: formData.alergias.trim() || null,
                afecciones: formData.afecciones.trim() || null
            };

            const respuesta = await fetch(`${API_URL}/personas`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.mensaje || errData.error || 'No se pudo registrar el paciente');
            }

            const nombreCompleto = [
                payload.primer_nombre,
                payload.segundo_nombre,
                payload.primer_apellido,
                payload.segundo_apellido
            ]
                .filter(Boolean)
                .join(' ');

            await Swal.fire({
                title: '¡Paciente Registrado!',
                text: `${nombreCompleto} (${cedulaFormateada}) ha sido incorporado al sistema nacional.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
        } catch (error) {
            Swal.fire(
                'Error al registrar paciente',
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

                            {/* Primer Nombre y Segundo Nombre */}
                            <div className="grupo-campo">
                                <label htmlFor="primerNombre">Primer Nombre</label>
                                <input
                                    type="text"
                                    id="primerNombre"
                                    value={formData.primerNombre}
                                    onChange={handleChange}
                                    placeholder="Ej: María"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="segundoNombre">Segundo Nombre (Opcional)</label>
                                <input
                                    type="text"
                                    id="segundoNombre"
                                    value={formData.segundoNombre}
                                    onChange={handleChange}
                                    placeholder="Ej: Valentina"
                                />
                            </div>

                            {/* Primer Apellido y Segundo Apellido */}
                            <div className="grupo-campo">
                                <label htmlFor="primerApellido">Primer Apellido</label>
                                <input
                                    type="text"
                                    id="primerApellido"
                                    value={formData.primerApellido}
                                    onChange={handleChange}
                                    placeholder="Ej: Gómez"
                                    required
                                />
                            </div>

                            <div className="grupo-campo">
                                <label htmlFor="segundoApellido">Segundo Apellido (Opcional)</label>
                                <input
                                    type="text"
                                    id="segundoApellido"
                                    value={formData.segundoApellido}
                                    onChange={handleChange}
                                    placeholder="Ej: Rivas"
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

                            {/* Dirección Domiciliaria */}
                          <div className="grupo-campo col-completa">
                              <label htmlFor="direccion">Dirección de Residencia</label>
                              <input
                                  type="text"
                                  id="direccion"
                                  value={formData.direccion}
                                  onChange={handleChange}
                                  placeholder="Ej: Estado Guárico, San Juan de los Morros, Sector..."
                                  required
                              />
                          </div>

                          {/* Alergias */}
                          <div className="grupo-campo">
                              <label htmlFor="alergias">Alergias Conocidas</label>
                              <textarea
                                  id="alergias"
                                  value={formData.alergias}
                                  onChange={handleChange}
                                  placeholder="Ej: Penicilina, sulfas, látex... (Dejar vacío si no presenta)"
                              ></textarea>
                          </div>

                          {/* Afecciones / Condiciones Médicas */}
                          <div className="grupo-campo">
                              <label htmlFor="afecciones">Afecciones o Condiciones Médicas</label>
                              <textarea
                                  id="afecciones"
                                  value={formData.afecciones}
                                  onChange={handleChange}
                                  placeholder="Ej: Asma, hipertensión, diabetes... (Dejar vacío si no presenta)"
                              ></textarea>
                          </div>


                        </div>

                        {/* Botones de Acción */}
                        <div className="form-acciones">
                            <button type="button" onClick={handleReset} className="btn btn-cancelar">Limpiar</button>
                            <button type="submit" className="btn btn-primario" disabled={guardando}>
                                <i className="fa-solid fa-floppy-disk"></i> {guardando ? 'Registrando...' : 'Registrar Paciente'}
                            </button>
                        </div>
                    </form>

                </div>
            </main>
        </div>
    );
}