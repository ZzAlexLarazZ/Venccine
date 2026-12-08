import React, { useState } from 'react';
import './RegistroCentro.css';

export default function RegistroCentro({ onNavigate }) {
    // Estado para los campos del formulario
    const [formData, setFormData] = useState({
        nombreCentro: '',
        rifCentro: '',
        telefonoMaster: '',
        emergencias: '',
        asistenteVirtual: '',
        gerente: '',
        dirMedico: '',
        dirComercial: '',
        dirLegal: '',
        sedePrincipal: '',
        otrasSedes: ''
    });

    // Estado para las previsualizaciones de las imágenes
    const [previews, setPreviews] = useState({
        fileExt: 'fuera1.jpeg',
        fileInt: 'dentro.jpg',
        fileLogo: 'logo.webp'
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFileChange = (e) => {
        const { id } = e.target;
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setPreviews((prev) => ({ ...prev, [id]: imageUrl }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Centro de salud "${formData.nombreCentro}" registrado con éxito!`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) onNavigate(vista);
    };

    return (
        <div className="registro-centro-root">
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
                <a href="#centros" onClick={(e) => irA(e, 'registro-centro.html')} className="activo">Centros de Salud</a>
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')}>Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Contenedor Principal */}
            <main className="contenedor-principal">
                <h1 className="titulo-vista">Registro de Centro de Salud</h1>

                {/* Formulario para agregar un nuevo centro */}
                <div className="tarjeta-formulario">
                    <form onSubmit={handleSubmit}>

                        {/* Bloque 1: Identificación y Contacto */}
                        <div className="seccion-bloque">
                            <h2><i className="fa-solid fa-hospital" style={{ color: 'var(--primary)' }}></i> Datos de la Institución</h2>
                            <hr />
                            <div className="grid-campos">
                                <div className="campo">
                                    <label htmlFor="nombreCentro">Nombre Completo de la Institución</label>
                                    <input
                                        type="text"
                                        id="nombreCentro"
                                        value={formData.nombreCentro}
                                        onChange={handleChange}
                                        placeholder="Ej: Centro Clínico Fénix Salud"
                                        required
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="rifCentro">Registro Fiscal (RIF)</label>
                                    <input
                                        type="text"
                                        id="rifCentro"
                                        value={formData.rifCentro}
                                        onChange={handleChange}
                                        placeholder="Ej: J-299290548"
                                        required
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="telefonoMaster">Número de Contacto / Máster</label>
                                    <input
                                        type="tel"
                                        id="telefonoMaster"
                                        value={formData.telefonoMaster}
                                        onChange={handleChange}
                                        placeholder="Ej: 0500-3364901"
                                        required
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="emergencias">Línea de Emergencias</label>
                                    <input
                                        type="tel"
                                        id="emergencias"
                                        value={formData.emergencias}
                                        onChange={handleChange}
                                        placeholder="Ej: 0212-8202201"
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="asistenteVirtual">WhatsApp / Asistente Virtual</label>
                                    <input
                                        type="tel"
                                        id="asistenteVirtual"
                                        value={formData.asistenteVirtual}
                                        onChange={handleChange}
                                        placeholder="Ej: 0422-6282701"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Bloque 2: Directiva y Responsables */}
                        <div className="seccion-bloque">
                            <h2><i className="fa-solid fa-user-doctor" style={{ color: 'var(--primary)' }}></i> Directiva y Responsables</h2>
                            <hr />
                            <div className="grid-campos">
                                <div className="campo">
                                    <label htmlFor="gerente">CEO / Gerente a Cargo</label>
                                    <input
                                        type="text"
                                        id="gerente"
                                        value={formData.gerente}
                                        onChange={handleChange}
                                        placeholder="Ej: Lic. Óscar Díaz Santamaría"
                                        required
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="dirMedico">Director Médico</label>
                                    <input
                                        type="text"
                                        id="dirMedico"
                                        value={formData.dirMedico}
                                        onChange={handleChange}
                                        placeholder="Ej: Dr. Alberto Canorea"
                                        required
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="dirComercial">Director Comercial</label>
                                    <input
                                        type="text"
                                        id="dirComercial"
                                        value={formData.dirComercial}
                                        onChange={handleChange}
                                        placeholder="Ej: Dr. Vicenzo Mastrolonardo"
                                    />
                                </div>

                                <div className="campo">
                                    <label htmlFor="dirLegal">Representante Legal</label>
                                    <input
                                        type="text"
                                        id="dirLegal"
                                        value={formData.dirLegal}
                                        onChange={handleChange}
                                        placeholder="Ej: Dr. Andrés Trujillo"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Bloque 3: Sedes Operativas */}
                        <div className="seccion-bloque">
                            <h2><i className="fa-solid fa-map-location-dot" style={{ color: 'var(--primary)' }}></i> Sedes y Ubicaciones</h2>
                            <hr />
                            <div className="grid-campos">
                                <div className="campo col-completa">
                                    <label htmlFor="sedePrincipal">Sede Principal (Dirección exacta)</label>
                                    <input
                                        type="text"
                                        id="sedePrincipal"
                                        value={formData.sedePrincipal}
                                        onChange={handleChange}
                                        placeholder="Ej: Av. Guaicaipuro con Paramaconi, Edif. Centro Clínico, San Bernardino"
                                        required
                                    />
                                </div>

                                <div className="campo col-completa">
                                    <label htmlFor="otrasSedes">Otras Sedes o Puntos de Vacunación</label>
                                    <textarea
                                        id="otrasSedes"
                                        value={formData.otrasSedes}
                                        onChange={handleChange}
                                        placeholder="Ej: Sede Parque Cristal (Chacao), Vitalia Los Ruices (Calle Los Laboratorios)..."
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Bloque 4: Anexos y Logotipo */}
                        <div className="seccion-bloque">
                            <h2><i className="fa-solid fa-camera" style={{ color: 'var(--primary)' }}></i> Anexos y Logotipo Oficial</h2>
                            <p>Adjunta las imágenes representativas y el logotipo oficial de la institución.</p>
                            <hr />

                            <div className="grid-anexos">
                                {/* Casilla 1: Fachada Externa */}
                                <div className="caja-anexo">
                                    <i className="fa-solid fa-building icono-upload"></i>
                                    <div className="titulo-anexo">Fachada Externa</div>
                                    <span className="texto-ayuda">Vista frontal de la clínica</span>
                                    <label className="btn-cargar" htmlFor="fileExt">Seleccionar</label>
                                    <input
                                        type="file"
                                        id="fileExt"
                                        className="input-archivo"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                    <img src={previews.fileExt} alt="Fachada Externa" className="preview-mini" />
                                </div>

                                {/* Casilla 2: Instalaciones Internas */}
                                <div className="caja-anexo">
                                    <i className="fa-solid fa-hospital-user icono-upload"></i>
                                    <div className="titulo-anexo">Instalaciones Internas</div>
                                    <span className="texto-ayuda">Sala de espera o triage</span>
                                    <label className="btn-cargar" htmlFor="fileInt">Seleccionar</label>
                                    <input
                                        type="file"
                                        id="fileInt"
                                        className="input-archivo"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                    <img src={previews.fileInt} alt="Instalaciones Internas" className="preview-mini" />
                                </div>

                                {/* Casilla 3: Logotipo Oficial */}
                                <div className="caja-anexo">
                                    <i className="fa-solid fa-shield-halved icono-upload" style={{ color: 'var(--success-hover)' }}></i>
                                    <div className="titulo-anexo">Logotipo Oficial</div>
                                    <span className="texto-ayuda">Formato PNG o WebP</span>
                                    <label className="btn-cargar" htmlFor="fileLogo">Seleccionar</label>
                                    <input
                                        type="file"
                                        id="fileLogo"
                                        className="input-archivo"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                    <img src={previews.fileLogo} alt="Logotipo Institucional" className="preview-mini" style={{ objectFit: 'contain', background: '#fff' }} />
                                </div>
                            </div>
                        </div>

                        {/* Botones de Acción */}
                        <div className="form-acciones">
                            <button type="reset" className="btn btn-limpiar">Limpiar Formulario</button>
                            <button type="submit" className="btn btn-guardar">Registrar Centro de Salud</button>
                        </div>

                    </form>
                </div>

                {/* Sección Inferior: Listado de Centros Existentes */}
                <div className="tarjeta-listado">
                    <h2><i className="fa-solid fa-list-check" style={{ color: 'var(--primary)' }}></i> Centros de Salud Registrados en el Sistema</h2>
                    <p>Directorio institucional de centros habilitados para emisión de certificados y vacunación.</p>
                    <hr />

                    <div className="tabla-responsive">
                        <table className="tabla-centros">
                            <thead>
                                <tr>
                                    <th>Institución</th>
                                    <th>RIF</th>
                                    <th>Director Responsable</th>
                                    <th>Sedes Asociadas</th>
                                    <th>Contacto Máster</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <img src="logo.webp" alt="Fénix Salud" className="mini-thumb" />
                                        <strong>Centro Clínico Fénix Salud</strong>
                                    </td>
                                    <td>J-299290548</td>
                                    <td>Dr. Alberto Canorea (Dir. Médico)</td>
                                    <td>San Bernardino, Parque Cristal, Vitalia Los Ruices</td>
                                    <td>0500-3364901</td>
                                    <td><span className="badge-estado-centro">Activo</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
        </div>
    );
}