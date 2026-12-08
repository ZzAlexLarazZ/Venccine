import React, { useState } from 'react';
import './CertificadosPublicos.css';

export default function CertificadosPublicos({ onNavigate }) {
    const [busqueda, setBusqueda] = useState('');

    // Lista de certificados precargados
    const certificados = [
        {
            id: 1,
            estado: 'valido',
            codigo: '#CM-2026-104',
            nombre: 'Andrea Paola Rivas',
            cedula: 'V-28.112.405',
            tipo: 'Conducir (Vial 2do Grado)',
            emision: '10/10/2026'
        },
        {
            id: 2,
            estado: 'vencido',
            codigo: '#CM-2025-882',
            nombre: 'José Gregorio Silva',
            cedula: 'V-19.340.910',
            tipo: 'Manipulación de Alimentos',
            emision: '02/03/2025'
        },
        {
            id: 3,
            estado: 'valido',
            codigo: '#CM-2026-319',
            nombre: 'Mariana Del Valle Cruz',
            cedula: 'V-30.455.120',
            tipo: 'Salud Escolar / Deportivo',
            emision: '18/10/2026'
        }
    ];

    // Filtrado de certificados en tiempo real basado en el buscador
    const certificadosFiltrados = certificados.filter(cert => {
        const texto = `${cert.nombre} ${cert.cedula} ${cert.codigo} ${cert.tipo}`.toLowerCase();
        return texto.includes(busqueda.toLowerCase().trim());
    });

    const irA = (e, vista) => {
        e.preventDefault();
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
                        {certificadosFiltrados.length > 0 ? (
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
                                            onClick={(e) => irA(e, 'detalle-certificado.html')}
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