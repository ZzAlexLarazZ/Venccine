import React, { useState, useEffect } from 'react';
import './HistorialMaster.css';

const API_URL = 'http://localhost:3000/api';

export default function HistorialMaster({ onNavigate }) {
    const [buscarCedula, setBuscarCedula] = useState('');
    const [filtroPeriodo, setFiltroPeriodo] = useState('Histórico completo');

    const [personas, setPersonas] = useState([]);
    const [dosisList, setDosisList] = useState([]);
    const [vacunas, setVacunas] = useState([]);
    const [centros, setCentros] = useState([]);
    const [direcciones, setDirecciones] = useState([]);
    const [personal, setPersonal] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarDatosHistorial = async () => {
            try {
                const [resPers, resDosis, resVac, resCentros, resDirs, resPersonal] = await Promise.allSettled([
                    fetch(`${API_URL}/personas`),
                    fetch(`${API_URL}/dosis`),
                    fetch(`${API_URL}/vacunas`),
                    fetch(`${API_URL}/centros`),
                    fetch(`${API_URL}/direcciones`),
                    fetch(`${API_URL}/personal`)
                ]);

                const dataPers =
                    resPers.status === 'fulfilled' && resPers.value.ok ? await resPers.value.json() : [];
                const dataDosis =
                    resDosis.status === 'fulfilled' && resDosis.value.ok ? await resDosis.value.json() : [];
                const dataVac =
                    resVac.status === 'fulfilled' && resVac.value.ok ? await resVac.value.json() : [];
                const dataCentros =
                    resCentros.status === 'fulfilled' && resCentros.value.ok ? await resCentros.value.json() : [];
                const dataDirs =
                    resDirs.status === 'fulfilled' && resDirs.value.ok ? await resDirs.value.json() : [];
                const dataPersonal =
                    resPersonal.status === 'fulfilled' && resPersonal.value.ok ? await resPersonal.value.json() : [];

                const listaPersonas = Array.isArray(dataPers) ? dataPers : [];
                setPersonas(listaPersonas);
                setDosisList(Array.isArray(dataDosis) ? dataDosis : []);
                setVacunas(Array.isArray(dataVac) ? dataVac : []);
                setCentros(Array.isArray(dataCentros) ? dataCentros : []);
                setDirecciones(Array.isArray(dataDirs) ? dataDirs : []);
                setPersonal(Array.isArray(dataPersonal) ? dataPersonal : []);

                // Precargar la cédula del primer paciente encontrado en la base de datos
                if (listaPersonas.length > 0 && listaPersonas[0].cedula) {
                    setBuscarCedula(listaPersonas[0].cedula);
                }
            } catch (error) {
                console.error('Error cargando historial máster:', error);
            } finally {
                setCargando(false);
            }
        };

        cargarDatosHistorial();
    }, []);

    // Buscar paciente que coincida con la cédula escrita
    const cedulaLimpia = buscarCedula.trim().toLowerCase();
    const pacienteActual = cedulaLimpia
        ? personas.find((p) => p.cedula && p.cedula.toLowerCase() === cedulaLimpia) ||
          personas.find((p) => p.cedula && p.cedula.toLowerCase().includes(cedulaLimpia))
        : null;

    // Armar nombre completo y dirección del titular
    const nombreCompleto = pacienteActual
        ? [
              pacienteActual.primer_nombre,
              pacienteActual.segundo_nombre,
              pacienteActual.primer_apellido,
              pacienteActual.segundo_apellido
          ]
              .filter(Boolean)
              .map((s) => String(s).trim())
              .join(' ')
        : '';

    const direccionObj = pacienteActual
        ? direcciones.find(
              (d) =>
                  d.id_persona === pacienteActual.id_persona ||
                  d.id_direccion === pacienteActual.id_direccion
          )
        : null;

    const direccionTexto =
      pacienteActual?.direccion ||
      (direccionObj
          ? [
                direccionObj.estado,
                direccionObj.municipio,
                direccionObj.parroquia,
                direccionObj.sector || direccionObj.referencia
            ]
                .filter(Boolean)
                .join(', ')
          : 'No registrada en el sistema');

    // Filtrar dosis del paciente y aplicar filtro de período
    const dosisFiltradas = pacienteActual
        ? dosisList
              .filter(
                  (d) =>
                      d.id_persona === pacienteActual.id_persona ||
                      (d.cedula && d.cedula.toLowerCase() === pacienteActual.cedula.toLowerCase())
              )
              .filter((d) => {
                  if (
                      !filtroPeriodo ||
                      filtroPeriodo === 'Seleccione un período...' ||
                      filtroPeriodo === 'Histórico completo'
                  ) {
                      return true;
                  }
                  const fechaRaw = d.fecha_aplicacion || d.fecha;
                  if (!fechaRaw) return true;
                  const fechaDosis = new Date(fechaRaw);
                  if (isNaN(fechaDosis.getTime())) return true;

                  const hoy = new Date();
                  if (filtroPeriodo === 'Último mes') {
                      const haceUnMes = new Date();
                      haceUnMes.setMonth(hoy.getMonth() - 1);
                      return fechaDosis >= haceUnMes;
                  }
                  if (filtroPeriodo === 'Últimos 3 meses') {
                      const haceTresMeses = new Date();
                      haceTresMeses.setMonth(hoy.getMonth() - 3);
                      return fechaDosis >= haceTresMeses;
                  }
                  if (filtroPeriodo === 'Este año (2026)') {
                      return fechaDosis.getFullYear() === 2026;
                  }
                  return true;
              })
              .map((d) => {
                  const vacObj = vacunas.find((v) => (v.id_vacunas || v.id_vacuna) === (d.id_vacunas || d.id_vacuna));
                  const centroObj = centros.find((c) => c.id_centro === d.id_centro);
                  const persObj = personal.find((per) => per.id_personal === d.id_personal);

                  const nombreVacuna =
                      d.nombre_vacuna ||
                      d.vacuna ||
                      (vacObj ? vacObj.nombre || vacObj.nombre_vacuna : `Vacuna #${d.id_vacuna || ''}`);

                  const numDosis = d.numero_dosis || d.dosis;
                  const descripcionDosis = numDosis ? `${numDosis} (${nombreVacuna})` : nombreVacuna;

                  const nombreResponsable = persObj
                      ? [persObj.primer_nombre, persObj.primer_apellido].filter(Boolean).join(' ')
                      : d.responsable || d.personal || 'Personal Sanitario Asignado';

                  return {
                      ...d,
                      descripcionDosis,
                      nombreCentro:
                          d.nombre_centro ||
                          d.centro ||
                          (centroObj ? centroObj.nombre : 'Centro de Salud Registrado'),
                      loteTexto: d.lote || d.numero_lote || 'No especificado',
                    responsableTexto: nombreResponsable,
                    observacionesTexto: d.observaciones || 'Sin observaciones registradas',
                    fechaFormateada:
                          d.fecha_aplicacion || d.fecha
                              ? new Date(d.fecha_aplicacion || d.fecha).toLocaleDateString('es-VE')
                              : 'No registrada'
                  };
              })
        : [];

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="historial-master-root">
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
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')} className="activo">Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <h1>Historial de Vacunación (Máster)</h1>
            </div>

            {/* Barra de Filtros y Búsqueda */}
            <section className="papita">
                <div className="search-box">
                    <label htmlFor="buscarCedula">Buscar por Cédula:</label>
                    <input
                        type="text"
                        id="buscarCedula"
                        value={buscarCedula}
                        onChange={(e) => setBuscarCedula(e.target.value)}
                        placeholder="Ej: V-22918432"
                    />
                </div>
                <div className="search-box">
                    <label htmlFor="filtroPeriodo">Filtrar por Período de Tiempo:</label>
                    <select
                        id="filtroPeriodo"
                        value={filtroPeriodo}
                        onChange={(e) => setFiltroPeriodo(e.target.value)}
                    >
                        <option>Seleccione un período...</option>
                        <option>Último mes</option>
                        <option>Últimos 3 meses</option>
                        <option>Este año (2026)</option>
                        <option>Histórico completo</option>
                    </select>
                </div>
            </section>

            {/* Ficha del Expediente Consultado */}
            <main className="container">
                <h2>
                    <i className="fa-solid fa-id-card" style={{ color: 'var(--primary)' }}></i>{' '}
                    Expediente del Paciente Cédula: {pacienteActual ? pacienteActual.cedula : buscarCedula || '---'}
                </h2>

                {cargando ? (
                    <div className="info-group">
                        <div className="info-value">Cargando registros desde la base de datos...</div>
                    </div>
                ) : !pacienteActual ? (
                    <div className="info-group">
                        <div className="info-value">
                            No se encontró ningún paciente registrado con la cédula "{buscarCedula}".
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Tarjeta Interna: Datos Personales del Paciente */}
                        <div className="bloque-paciente">
                            <h5><i className="fa-solid fa-user-check"></i> Ficha de Identidad del Titular</h5>

                            <div className="info-group">
                                <span className="info-label">Nombre Completo:</span>
                                <div className="info-value">{nombreCompleto || 'Sin nombre registrado'}</div>
                            </div>

                            <div className="info-group">
                                <span className="info-label">Dirección Domiciliaria:</span>
                                <div className="info-value">{direccionTexto}</div>
                            </div>

                            <div className="info-group" style={{ marginBottom: 0 }}>
                                <span className="info-label">Correo Electrónico:</span>
                                <div className="info-value">{pacienteActual.correo || 'No registrado'}</div>
                            </div>

                          <div className="info-group">
                              <span className="info-label">Alergias Conocidas:</span>
                              <div className="info-value" style={{ color: pacienteActual.alergias ? '#b91c1c' : 'inherit', fontWeight: pacienteActual.alergias ? '600' : 'normal' }}>
                                  {pacienteActual.alergias || 'No presenta'}
                              </div>
                          </div>

                          <div className="info-group" style={{ marginBottom: 0 }}>
                              <span className="info-label">Afecciones / Condiciones Médicas:</span>
                              <div className="info-value">
                                  {pacienteActual.afecciones || 'No presenta'}
                              </div>
                          </div>
                        </div>

                        {/* Listado de Dosis Aplicadas según el Período */}
                        {dosisFiltradas.length === 0 ? (
                            <div className="info-group" style={{ marginTop: '1.25rem' }}>
                                <span className="info-label">Registro de Inmunizaciones:</span>
                                <div className="info-value">
                                    Este paciente no posee dosis registradas para el período seleccionado ({filtroPeriodo}).
                                </div>
                            </div>
                        ) : (
                            dosisFiltradas.map((dosis, idx) => (
                                <div
                                    key={dosis.id_dosis || idx}
                                    style={{
                                        marginTop: '1.25rem',
                                        paddingTop: idx > 0 ? '1.25rem' : 0,
                                        borderTop: idx > 0 ? '1px dashed #cbd5e1' : 'none'
                                    }}
                                >
                                    <div className="info-group">
                                        <span className="info-label">Fecha de Vacunación:</span>
                                        <div className="info-value">{dosis.fechaFormateada}</div>
                                    </div>

                                    <div className="info-group">
                                        <span className="info-label">Dosis Colocada:</span>
                                        <div className="info-value">{dosis.descripcionDosis}</div>
                                    </div>

                                    <div className="info-group">
                                        <span className="info-label">Centro de Salud donde fue atendido:</span>
                                        <div className="info-value">{dosis.nombreCentro}</div>
                                    </div>

                                    <div className="info-group">
                                        <span className="info-label">Lote de Vacuna:</span>
                                        <div className="info-value">{dosis.loteTexto}</div>
                                    </div>

                                    <div className="info-group">
                                      <span className="info-label">Personal Responsable:</span>
                                      <div className="info-value">{dosis.responsableTexto}</div>
                                  </div>

                                  <div className="info-group">
                                      <span className="info-label">Observaciones Clínicas de la Dosis:</span>
                                      <div className="info-value">{dosis.observacionesTexto}</div>
                                  </div>
                                </div>
                            ))
                        )}
                    </>
                )}
            </main>
        </div>
    );
}