import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './RegistroCentro.css';

const API_URL = 'http://localhost:3000/api';

export default function RegistroCentro({ onNavigate }) {
    const estadoInicial = {
        nombre: '',
        rif: '',
        numeroContacto: '',
        numeroEmergencia: '',
        whatsapp: '',
        gerente: '',
        directorMedico: '',
        directorComercial: '',
        idEstado: '',
        idMunicipio: '',
        idParroquia: '',
        direccion: '',
        direccionAlt: ''
    };

    const [formData, setFormData] = useState(estadoInicial);
    const [archivos, setArchivos] = useState({
        anexo_ext: '',
        anexo_int: '',
        logo: ''
    });
    const [previews, setPreviews] = useState({
        anexo_ext: '',
        anexo_int: '',
        logo: ''
    });

    const [estados, setEstados] = useState([]);
    const [municipios, setMunicipios] = useState([]);
    const [parroquias, setParroquias] = useState([]);
    const [centrosLista, setCentrosLista] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);

    const cargarTodo = async () => {
        setCargando(true);
        try {
            const [resCentros, resEstados, resMunicipios, resParroquias] = await Promise.allSettled([
                fetch(`${API_URL}/centros`),
                fetch(`${API_URL}/estados`),
                fetch(`${API_URL}/municipios`),
                fetch(`${API_URL}/parroquias`)
            ]);

            if (resCentros.status === 'fulfilled' && resCentros.value.ok) {
                const data = await resCentros.value.json();
                if (Array.isArray(data)) setCentrosLista(data);
            }
            if (resEstados.status === 'fulfilled' && resEstados.value.ok) {
                const data = await resEstados.value.json();
                if (Array.isArray(data)) setEstados(data);
            }
            if (resMunicipios.status === 'fulfilled' && resMunicipios.value.ok) {
                const data = await resMunicipios.value.json();
                if (Array.isArray(data)) setMunicipios(data);
            }
            if (resParroquias.status === 'fulfilled' && resParroquias.value.ok) {
                const data = await resParroquias.value.json();
                if (Array.isArray(data)) setParroquias(data);
            }
        } catch (error) {
            console.error('Error cargando catálogos y centros:', error);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarTodo();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (id === 'idEstado') {
            setFormData((prev) => ({
                ...prev,
                idEstado: value,
                idMunicipio: '',
                idParroquia: ''
            }));
            return;
        }
        if (id === 'idMunicipio') {
            setFormData((prev) => ({
                ...prev,
                idMunicipio: value,
                idParroquia: ''
            }));
            return;
        }
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFileChange = (e, campo) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        setArchivos((prev) => ({ ...prev, [campo]: file.name }));
        const urlPreview = URL.createObjectURL(file);
        setPreviews((prev) => ({ ...prev, [campo]: urlPreview }));
    };

    const handleReset = () => {
        setFormData(estadoInicial);
        setArchivos({ anexo_ext: '', anexo_int: '', logo: '' });
        setPreviews({ anexo_ext: '', anexo_int: '', logo: '' });
    };

    const municipiosFiltrados = formData.idEstado
        ? municipios.filter((m) => String(m.id_estado) === String(formData.idEstado))
        : municipios;

    const parroquiasFiltradas = formData.idMunicipio
        ? parroquias.filter((p) => String(p.id_municipio) === String(formData.idMunicipio))
        : parroquias;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const parroquiaId =
            formData.idParroquia || (parroquias.length > 0 ? parroquias[0].id_parroquia : null);

        if (!parroquiaId) {
            Swal.fire(
                'Parroquia requerida',
                'Selecciona una parroquia válida para ubicar el centro de salud.',
                'warning'
            );
            return;
        }

        const detallesExtra = [
            formData.direccionAlt.trim(),
            formData.numeroContacto ? `Tel: ${formData.numeroContacto.trim()}` : '',
            formData.whatsapp ? `WA: ${formData.whatsapp.trim()}` : '',
            formData.directorMedico ? `Dir. Médico: ${formData.directorMedico.trim()}` : '',
            formData.directorComercial ? `Dir. Comercial: ${formData.directorComercial.trim()}` : ''
        ]
            .filter(Boolean)
            .join(' | ');

        const payload = {
            nombre: formData.nombre.trim(),
            rif: formData.rif.trim(),
            direccion: formData.direccion.trim() || 'Dirección principal registrada',
            numero_emergencia: (formData.numeroEmergencia || formData.numeroContacto).trim(),
            gerente: formData.gerente.trim(),
            direccion_alt: detallesExtra || null,
            anexo_ext: archivos.anexo_ext || 'fachada_default.jpg',
            anexo_int: archivos.anexo_int || 'interior_default.jpg',
            logo: archivos.logo || 'logo_default.png',
            id_parroquia: Number(parroquiaId)
        };

        setGuardando(true);
        try {
            const respuesta = await fetch(`${API_URL}/centros`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.error || errData.mensaje || 'Error al registrar el centro');
            }

            await Swal.fire({
                title: '¡Centro Registrado!',
                text: `La institución "${payload.nombre}" se guardó correctamente en la base de datos.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
            cargarTodo();
        } catch (error) {
            Swal.fire('Error al registrar', error.message, 'error');
        } finally {
            setGuardando(false);
        }
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) onNavigate(vista);
    };

    return (
        <div className="registro-centro-root">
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

            <div className="titulo">
                <h1>Registro de Centro de Salud</h1>
            </div>

            <main className="container">
                <form onSubmit={handleSubmit}>
                    {/* Datos de la Institución */}
                    <h2><i className="fa-solid fa-hospital" style={{ color: 'var(--primary)' }}></i> Datos de la Institución</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="nombre" className="info-label">Nombre Completo de la Institución</label>
                            <input
                                type="text"
                                id="nombre"
                                className="info-input"
                                value={formData.nombre}
                                onChange={handleChange}
                                placeholder="Ej: Hospital Central Dr. Luis Razetti"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="rif" className="info-label">Registro Fiscal (RIF)</label>
                            <input
                                type="text"
                                id="rif"
                                className="info-input"
                                value={formData.rif}
                                onChange={handleChange}
                                placeholder="Ej: J-20004589-1"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="numeroContacto" className="info-label">Número de Contacto / Máster</label>
                            <input
                                type="text"
                                id="numeroContacto"
                                className="info-input"
                                value={formData.numeroContacto}
                                onChange={handleChange}
                                placeholder="Ej: 0212-5550101"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="numeroEmergencia" className="info-label">Línea de Emergencias</label>
                            <input
                                type="text"
                                id="numeroEmergencia"
                                className="info-input"
                                value={formData.numeroEmergencia}
                                onChange={handleChange}
                                placeholder="Ej: 0800-SALUD-00"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="whatsapp" className="info-label">WhatsApp / Asistente Virtual</label>
                            <input
                                type="text"
                                id="whatsapp"
                                className="info-input"
                                value={formData.whatsapp}
                                onChange={handleChange}
                                placeholder="Ej: 0414-0000000"
                            />
                        </div>
                    </div>

                    {/* Directiva y Responsables */}
                    <h2 style={{ marginTop: '1.5rem' }}><i className="fa-solid fa-user-doctor" style={{ color: 'var(--primary)' }}></i> Directiva y Responsables</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="gerente" className="info-label">CEO / Gerente a Cargo</label>
                            <input
                                type="text"
                                id="gerente"
                                className="info-input"
                                value={formData.gerente}
                                onChange={handleChange}
                                placeholder="Nombre del director general"
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="directorMedico" className="info-label">Director Médico</label>
                            <input
                                type="text"
                                id="directorMedico"
                                className="info-input"
                                value={formData.directorMedico}
                                onChange={handleChange}
                                placeholder="Nombre del director médico"
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="directorComercial" className="info-label">Director Comercial</label>
                            <input
                                type="text"
                                id="directorComercial"
                                className="info-input"
                                value={formData.directorComercial}
                                onChange={handleChange}
                                placeholder="Nombre del coordinador"
                            />
                        </div>
                    </div>

                    {/* Ubicación Geográfica */}
                    <h2 style={{ marginTop: '1.5rem' }}><i className="fa-solid fa-location-dot" style={{ color: 'var(--primary)' }}></i> Ubicación Geográfica</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="idEstado" className="info-label">Estado</label>
                            <select id="idEstado" className="info-input" value={formData.idEstado} onChange={handleChange}>
                                <option value="">Todos / Seleccione...</option>
                                {estados.map((est) => (
                                    <option key={est.id_estado} value={est.id_estado}>{est.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="info-group">
                            <label htmlFor="idMunicipio" className="info-label">Municipio</label>
                            <select id="idMunicipio" className="info-input" value={formData.idMunicipio} onChange={handleChange}>
                                <option value="">Todos / Seleccione...</option>
                                {municipiosFiltrados.map((mun) => (
                                    <option key={mun.id_municipio} value={mun.id_municipio}>{mun.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div className="info-group">
                            <label htmlFor="idParroquia" className="info-label">Parroquia *</label>
                            <select
                                id="idParroquia"
                                className="info-input"
                                value={formData.idParroquia}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Seleccione parroquia...</option>
                                {parroquiasFiltradas.map((par) => (
                                    <option key={par.id_parroquia} value={par.id_parroquia}>{par.nombre}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                        <div className="info-group">
                            <label htmlFor="direccion" className="info-label">Dirección Física Exacta *</label>
                            <input
                                type="text"
                                id="direccion"
                                className="info-input"
                                value={formData.direccion}
                                onChange={handleChange}
                                placeholder="Av. Principal, Sector..."
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="direccionAlt" className="info-label">Punto de Referencia / Sede Alterna</label>
                            <input
                                type="text"
                                id="direccionAlt"
                                className="info-input"
                                value={formData.direccionAlt}
                                onChange={handleChange}
                                placeholder="Frente a la plaza..."
                            />
                        </div>
                    </div>

                    {/* Anexos Fotográficos y Logotipo */}
                    <h2 style={{ marginTop: '1.5rem' }}><i className="fa-solid fa-images" style={{ color: 'var(--primary)' }}></i> Anexos y Logotipo</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                        <div className="info-group">
                            <label className="info-label">Fachada Exterior</label>
                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'anexo_ext')} />
                            {previews.anexo_ext && (
                                <img src={previews.anexo_ext} alt="Fachada" style={{ width: '100%', height: '100px', objectFit: 'cover', marginTop: '0.5rem', borderRadius: '8px' }} />
                            )}
                        </div>

                        <div className="info-group">
                            <label className="info-label">Área Interna</label>
                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'anexo_int')} />
                            {previews.anexo_int && (
                                <img src={previews.anexo_int} alt="Interior" style={{ width: '100%', height: '100px', objectFit: 'cover', marginTop: '0.5rem', borderRadius: '8px' }} />
                            )}
                        </div>

                        <div className="info-group">
                            <label className="info-label">Logotipo Oficial</label>
                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} />
                            {previews.logo && (
                                <img src={previews.logo} alt="Logo" style={{ width: '100%', height: '100px', objectFit: 'contain', marginTop: '0.5rem', borderRadius: '8px' }} />
                            )}
                        </div>
                    </div>

                    <div className="form-acciones">
                        <button type="button" onClick={handleReset} className="btn btn-limpiar">Limpiar Formulario</button>
                        <button type="submit" className="btn btn-enviar" disabled={guardando}>
                            {guardando ? 'Registrando...' : 'Registrar Centro de Salud'}
                        </button>
                    </div>
                </form>

                {/* Directorio de Centros Registrados */}
                <div style={{ marginTop: '2.5rem' }}>
                    <h2><i className="fa-solid fa-list-check" style={{ color: 'var(--primary)' }}></i> Centros de Salud Registrados</h2>
                    <div className="tabla-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Institución</th>
                                    <th>RIF</th>
                                    <th>Ubicación</th>
                                    <th>Gerente</th>
                                    <th>Emergencias</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cargando ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center' }}>Cargando centros...</td></tr>
                                ) : centrosLista.length === 0 ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center' }}>No hay centros registrados todavía.</td></tr>
                                ) : (
                                    centrosLista.map((c) => (
                                        <tr key={c.id_centro}>
                                            <td><strong>{c.nombre}</strong></td>
                                            <td>{c.rif}</td>
                                            <td>{[c.estado, c.municipio, c.parroquia].filter(Boolean).join(', ') || c.direccion}</td>
                                            <td>{c.gerente}</td>
                                            <td>{c.numero_emergencia}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}