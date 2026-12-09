import React, { useState, useEffect } from 'react';
import './CertificadosPublicos.css';

const API_URL = 'http://localhost:3000/api';

export default function CertificadosPublicos({ onNavigate }) {
    const [busqueda, setBusqueda] = useState('');
    const [certificados, setCertificados] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarCertificados = async () => {
            try {
                const respuesta = await fetch(`${API_URL}/certificados`);
                if (!respuesta.ok) throw new Error('Error al obtener certificados');

                const data = await respuesta.json();
                const lista = Array.isArray(data) ? data : [];

                const formateados = lista.map((item, index) => {
                    // Armar nombre completo contemplando las columnas de tu tabla persona
                    const nombrePersona = [
                        item.primer_nombre,
                        item.segundo_nombre,
                        item.primer_apellido,
                        item.segundo_apellido
                    ]
                        .filter(Boolean)
                        .map((parte) => String(parte).trim())
                        .join(' ');

                    // Determinar si está válido o vencido
                    let estadoCalc = 'valido';
                    if (item.estado) {
                        estadoCalc = item.estado.toLowerCase().includes('vencid') ? 'vencido' : 'valido';
                    } else if (item.estatus) {
                        estadoCalc = item.estatus.toLowerCase().includes('vencid') ? 'vencido' : 'valido';
                    } else if (item.fecha_vencimiento) {
                        estadoCalc = new Date(item.fecha_vencimiento) < new Date() ? 'vencido' : 'valido';
                    }

                    // Formatear fecha de emisión
                    const fechaRaw = item.fecha_emision || item.emision || item.fecha;
                    const emisionFormateada = fechaRaw
                        ? new Date(fechaRaw).toLocaleDateString('es-VE')
                        : 'No registrada';

                    return {
                        ...item,
                        id: item.id_certificado || item.id || index + 1,
                        estado: estadoCalc,
                        codigo: item.codigo || item.codigo_certificado || `#CM-${String(item.id_certificado || index + 1).padStart(4, '0')}`,
                        nombre: nombrePersona || item.nombre || item.paciente || 'Paciente Registrado',
                        cedula: item.cedula || 'Sin cédula',
                        tipo: item.tipo || item.tipo_certificado || item.nombre_vacuna || 'Certificado de Vacunación',
                        emision: emisionFormateada
                    };
                });

                setCertificados(formateados);
            } catch (error) {
                console.error('Error cargando certificados:', error);
            } finally {
                setCargando(false);
            }
        };

        cargarCertificados();
    }, []);

    // Filtrado de certificados en tiempo real basado en el buscador
    const certificadosFiltrados = certificados.filter((cert) => {
        const texto = `${cert.nombre} ${cert.cedula} ${cert.codigo} ${cert.tipo}`.toLowerCase();
        return texto.includes(busqueda.toLowerCase().trim());
    });

    const irA = (e, vista, certificadoSeleccionado = null) => {
        e.preventDefault();
        if (certificadoSeleccionado) {
            localStorage.setItem('certificadoSeleccionado', JSON.stringify(certificadoSeleccionado));
        }
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="certificados-publicos-root">
            {/* Cabecera Institucional Unificada */}
            <header className="teta">
                <i className="fa-solid fa-pills izq"></i>
                <h1>Venccine</h1>
                <div className="subtitulo-sistema">Instituto de Vacunación Nacional</div>
                <i className="fa-solid fa-pills der"></i>
            </header>

            {/* Barra de Navegación Global */}
            <nav className="navbar-global">
                <a href="#certificados" onClick={(e) => irA(e, 'certificados-publicos.html')} className="activo">Certificados Públicos</a>
                <a href="#paciente" onClick={(e) => irA(e, 'registro-paciente.html')}>Nuevo Paciente</a>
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

            {/* Contenido Principal */}
            <main className="contenedor">

                {/* Buscador Interactivo */}
                <section className="seccion-busqueda">
                    <div className="titulos-seccion">
                        <h2>Consulta Pública de Certificados</h2>
                        <p>Valida la autenticidad y vigencia de certificados médicos emitidos a nivel nacional.</p>
                    </div>

                    <div className="caja-buscador">
                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar por cédula o nombre del paciente..."
                        />
                        <button type="button" className="btn btn-primario">
                            <i className="fa-solid fa-magnifying-glass"></i> Buscar
                        </button>
                    </div>
                </section>

                {/* Cuadrícula de Tarjetas */}
                <section className="seccion-certificados">
                    <div className="grid-tarjetas">
                        {cargando ? (
                            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--gray)', padding: '2rem' }}>
                                Cargando certificados desde la base de datos...
                            </p>
                        ) : certificadosFiltrados.length > 0 ? (
                            certificadosFiltrados.map((cert) => (
                                <article className="tarjeta-certificado" key={cert.id}>
                                    <div className="tarjeta-encabezado">
                                        <span className={`badge ${cert.estado}`}>{cert.estado === 'valido' ? 'Válido' : 'Vencido'}</span>
                                        <span className="codigo-certificado">{cert.codigo}</span>
                                    </div>
                                    <div className="tarjeta-cuerpo">
                                        <h3 className="paciente-nombre">{cert.nombre}</h3>
                                        <p><strong>Cédula:</strong> {cert.cedula}</p>
                                        <p><strong>Tipo:</strong> {cert.tipo}</p>
                                        <p><strong>Emisión:</strong> {cert.emision}</p>
                                    </div>
                                    <div className="tarjeta-acciones">
                                        <a
                                            href="#detalle"
                                            onClick={(e) => irA(e, 'detalle-certificado.html', cert)}
                                            className="btn btn-secundario"
                                        >
                                            Ver Comprobante
                                        </a>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--gray)', padding: '2rem' }}>
                                No se encontraron certificados que coincidan con la búsqueda.
                            </p>
                        )}
                    </div>
                </section>

            </main>
        </div>
    );
}