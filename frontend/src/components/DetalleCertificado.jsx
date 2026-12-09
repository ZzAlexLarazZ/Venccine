import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './DetalleCertificado.css';

const API_URL = 'http://localhost:3000/api';

export default function DetalleCertificado({ onNavigate }) {
    const [cedulaInput, setCedulaInput] = useState('');
    const [paciente, setPaciente] = useState(null);
    const [direccionTexto, setDireccionTexto] = useState('No registrada');
    const [historial, setHistorial] = useState(null);
    const [dosisPaciente, setDosisPaciente] = useState([]);
    const [certificadoEmitido, setCertificadoEmitido] = useState(null);
    const [cargando, setCargando] = useState(true);
    
    

    // Calcular edad exacta a partir de fecha_nacimiento
    const calcularEdad = (fechaNacimiento) => {
        if (!fechaNacimiento) return 'No registrada';
        const hoy = new Date();
        const nac = new Date(fechaNacimiento);
        if (isNaN(nac.getTime())) return 'No registrada';
        let edad = hoy.getFullYear() - nac.getFullYear();
        const mes = hoy.getMonth() - nac.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nac.getDate())) {
            edad--;
        }
        return `${edad} años`;
    };

    const cargarExpedienteCompleto = async (cedulaBuscar) => {
        setCargando(true);
        try {
            let personaData = null;

            if (cedulaBuscar) {
                const resPersona = await fetch(`${API_URL}/personas/${encodeURIComponent(cedulaBuscar.trim())}`);
                if (resPersona.ok) {
                    personaData = await resPersona.json();
                } else if (resPersona.status === 404) {
                    Swal.fire('No encontrado', `No se encontró un paciente con la cédula ${cedulaBuscar}.`, 'info');
                    setCargando(false);
                    return;
                }
            } else {
                // Si se abrió directo sin seleccionar tarjeta, cargar el primer paciente registrado
                const resTodas = await fetch(`${API_URL}/personas`);
                if (resTodas.ok) {
                    const lista = await resTodas.json();
                    if (Array.isArray(lista) && lista.length > 0) {
                        personaData = lista[0];
                    }
                }
            }

            if (!personaData) {
                setPaciente(null);
                setCargando(false);
                return;
            }

            setPaciente(personaData);
            setCedulaInput(personaData.cedula || '');

            // Consultar en paralelo dirección, historial clínico, dosis y vacunas
            const [resDir, resHist, resDosis, resVacunas] = await Promise.allSettled([
                fetch(`${API_URL}/direcciones`),
                fetch(`${API_URL}/historiales`),
                fetch(`${API_URL}/dosis`),
                fetch(`${API_URL}/vacunas`)
            ]);

            // 1. Dirección del paciente
           if (personaData.direccion) {
              setDireccionTexto(personaData.direccion);
          } else if (resDir.status === 'fulfilled' && resDir.value.ok) {
              const dirs = await resDir.value.json();
              if (Array.isArray(dirs)) {
                  const dirPaciente = dirs.find(
                      (d) => d.id_persona === personaData.id_persona || d.id_direccion === personaData.id_direccion
                  );
                  if (dirPaciente) {
                      const partesDir = [
                          dirPaciente.estado,
                          dirPaciente.municipio ? `Mun. ${dirPaciente.municipio}` : null,
                          dirPaciente.parroquia ? `Parroquia ${dirPaciente.parroquia}` : null,
                          dirPaciente.sector || dirPaciente.calle || dirPaciente.referencia
                      ].filter(Boolean);
                      setDireccionTexto(partesDir.length > 0 ? partesDir.join(', ') : 'Registrada en sistema');
                  } else {
                      setDireccionTexto('No registrada');
                  }
              }
          }

          // Consultar certificado emitido en cert_salud para leer sus observaciones médicas
          try {
              const resCerts = await fetch(`${API_URL}/certificados`);
              if (resCerts.ok) {
                  const listaCerts = await resCerts.json();
                  const certMatch = Array.isArray(listaCerts)
                      ? listaCerts.filter((c) => Number(c.id_persona) === Number(personaData.id_persona)).pop()
                      : null;
                  setCertificadoEmitido(certMatch || null);
              }
          } catch {
              setCertificadoEmitido(null);
          }

            // 2. Historial diagnóstico del paciente
            if (resHist.status === 'fulfilled' && resHist.value.ok) {
                const hists = await resHist.value.json();
                if (Array.isArray(hists)) {
                    const histPaciente = hists.find(
                        (h) => h.id_persona === personaData.id_persona || h.cedula === personaData.cedula
                    );
                    setHistorial(histPaciente || null);
                }
            }

            // 3. Dosis aplicadas + catálogo de vacunas
            let catalogoVacunas = [];
            if (resVacunas.status === 'fulfilled' && resVacunas.value.ok) {
                const vacs = await resVacunas.value.json();
                if (Array.isArray(vacs)) catalogoVacunas = vacs;
            }

            if (resDosis.status === 'fulfilled' && resDosis.value.ok) {
                const todasDosis = await resDosis.value.json();
                if (Array.isArray(todasDosis)) {
                    const filtradas = todasDosis
                        .filter((d) => d.id_persona === personaData.id_persona || d.cedula === personaData.cedula)
                        .map((d) => {
                            const vacunaInfo = catalogoVacunas.find((v) => (v.id_vacunas || v.id_vacuna) === (d.id_vacunas || d.id_vacuna));
                            return {
                                ...d,
                                nombre_vacuna:
                                    d.nombre_vacuna ||
                                    d.vacuna ||
                                    (vacunaInfo ? vacunaInfo.nombre || vacunaInfo.nombre_vacuna : `Vacuna #${d.id_vacuna || ''}`)
                            };
                        });
                    setDosisPaciente(filtradas);
                }
            }
        } catch (error) {
            console.error('Error cargando detalle del certificado:', error);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        const guardado = localStorage.getItem('certificadoSeleccionado');
        if (guardado) {
            try {
                const cert = JSON.parse(guardado);
                if (cert && cert.cedula) {
                    cargarExpedienteCompleto(cert.cedula);
                    return;
                }
            } catch (e) {
                console.error(e);
            }
        }
        cargarExpedienteCompleto(null);
    }, []);

    const handleBuscarCertificado = (e) => {
        e.preventDefault();
        if (!cedulaInput.trim()) {
            Swal.fire('Campo vacío', 'Ingresa una cédula para consultar su certificado.', 'warning');
            return;
        }
        cargarExpedienteCompleto(cedulaInput.trim());
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    const nombresPaciente = paciente
        ? [paciente.primer_nombre, paciente.segundo_nombre].filter(Boolean).map((s) => s.trim()).join(' ')
        : '';

    const apellidosPaciente = paciente
        ? [paciente.primer_apellido, paciente.segundo_apellido].filter(Boolean).map((s) => s.trim()).join(' ')
        : '';

    const fechaNacimientoFormateada =
        paciente && paciente.fecha_nacimiento
            ? new Date(paciente.fecha_nacimiento).toLocaleDateString('es-VE')
            : 'No registrada';

    return (
        <div className="detalle-certificado-root">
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
                <a href="#detalle" onClick={(e) => irA(e, 'detalle-certificado.html')} className="activo">Detalle Certificado</a>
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

            {/* Área de Contenido Principal */}
            <main className="form" style={{ maxWidth: '100%', paddingLeft: '2rem', paddingRight: '2rem' }}>

                <div className="papita">
                    <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        <i className="fa-solid fa-file-medical"></i>
                    </div>

                    {/* Buscador rápido por cédula para consultar cualquier certificado */}
                    <form
                        onSubmit={handleBuscarCertificado}
                        style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}
                    >
                        <input
                            type="text"
                            value={cedulaInput}
                            onChange={(e) => setCedulaInput(e.target.value)}
                            placeholder="Buscar cédula (Ej: V-22918432)"
                            style={{ padding: '0.5rem 0.9rem', borderRadius: '8px', border: '1px solid #cbd5e1', minWidth: '220px' }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: 'none',
                                backgroundColor: 'var(--primary)',
                                color: '#fff',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            Cargar Certificado
                        </button>
                    </form>

                    {cargando ? (
                        <p style={{ textAlign: 'center', padding: '2rem' }}>Cargando datos oficiales del certificado...</p>
                    ) : !paciente ? (
                        <p style={{ textAlign: 'center', padding: '2rem' }}>
                            No hay pacientes registrados para mostrar. Ingresa una cédula o registra un paciente nuevo.
                        </p>
                    ) : (
                        <>
                            {/* Tabla 1: Datos Personales */}
                            <table className="mantequilla">
                                <thead>
                                    <tr>
                                        <th colSpan="2" style={{ textAlign: 'center', background: 'transparent', padding: 0 }}>
                                            <h2>Certificado Médico Oficial</h2>
                                            <h3>Datos del Paciente</h3>
                                            <hr />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Nombres del paciente:</td>
                                        <td>{nombresPaciente || 'No registrado'}</td>
                                    </tr>
                                    <tr>
                                        <td>Apellidos del paciente:</td>
                                        <td>{apellidosPaciente || 'No registrado'}</td>
                                    </tr>
                                    <tr>
                                        <td>Correo Electrónico:</td>
                                        <td>{paciente.correo || 'No registrado'}</td>
                                    </tr>
                                    <tr>
                                        <td>Cédula de Identidad:</td>
                                        <td>{paciente.cedula}</td>
                                    </tr>
                                    <tr>
                                        <td>Edad:</td>
                                        <td>{calcularEdad(paciente.fecha_nacimiento)}</td>
                                    </tr>
                                    <tr>
                                        <td>Fecha de Nacimiento:</td>
                                        <td>{fechaNacimientoFormateada}</td>
                                    </tr>
                                    <tr>
                                        <td>Dirección:</td>
                                        <td>{direccionTexto}</td>
                                    </tr>
                                    <tr>
                                        <td>Número Telefónico:</td>
                                        <td>{paciente.telefono || 'No registrado'}</td>
                                    </tr>
                                    <tr>
                                        <td>Tutor Legal:</td>
                                        <td>{paciente.tutor_legal || 'No posee'}</td>
                                    </tr>
                                    <tr>
                                        <td>Tipo de Sangre:</td>
                                        <td>{paciente.grupo_sanguineo ? paciente.grupo_sanguineo.toUpperCase() : 'No registrado'}</td>
                                    </tr>
                                    <tr>
                                      <td>Alergias Conocidas:</td>
                                      <td style={{ color: paciente.alergias ? '#b91c1c' : 'inherit', fontWeight: paciente.alergias ? '600' : 'normal' }}>
                                          {paciente.alergias || 'No presenta.'}
                                      </td>
                                  </tr>
                                  <tr>
                                      <td>Afecciones / Condiciones:</td>
                                      <td>{paciente.afecciones || 'No presenta.'}</td>
                                  </tr>
                                </tbody>
                            </table>

                            {/* Tabla 2: Historial Clínico Diagnóstico */}
                            <table className="mantequilla">
                                <thead>
                                    <tr>
                                        <th colSpan="2" style={{ textAlign: 'center', background: 'transparent', padding: 0 }}>
                                            <h3>Historial Médico Diagnóstico</h3>
                                            <hr />
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Infecciones Respiratorias:</td>
                                        <td>{historial?.infecciones_respiratorias || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Lesiones Corporales:</td>
                                        <td>{historial?.lesiones_corporales || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Hematomas Visibles:</td>
                                        <td>{historial?.hematomas || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Órganos Afectados:</td>
                                        <td>{historial?.organos_afectados || historial?.observaciones || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Presencia de ETS:</td>
                                        <td>{historial?.ets || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Fracturas:</td>
                                        <td>{historial?.fracturas || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Registro de Dopaje:</td>
                                        <td>{historial?.dopaje || 'No presenta.'}</td>
                                    </tr>
                                    <tr>
                                        <td>Presencia de Células Cancerígenas:</td>
                                        <td>{historial?.celulas_cancerigenas || 'No presenta.'}</td>
                                    </tr>
                                  <tr>
                                      <td>Observaciones Médicas y Validación:</td>
                                      <td>
                                          {certificadoEmitido?.observaciones ||
                                              dosisPaciente[dosisPaciente.length - 1]?.observaciones ||
                                              'Paciente apto, sin observaciones adicionales.'}
                                      </td>
                                  </tr>
                                </tbody>
                            </table>

                            {/* Tabla 3: Registro de Inmunizaciones */}
                            <table className="mantequilla">
                                <thead>
                                    <tr>
                                        <th colSpan="4" style={{ textAlign: 'center', background: 'transparent', padding: 0, borderBottom: 'none' }}>
                                            <h3>Historial de Vacunación</h3>
                                            <hr />
                                        </th>
                                    </tr>
                                    <tr>
                                        <th>Vacuna</th>
                                        <th>Lote</th>
                                        <th>Fecha de Aplicación</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dosisPaciente.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" style={{ textAlign: 'center', padding: '1rem' }}>
                                                Este paciente aún no posee dosis registradas en el sistema.
                                            </td>
                                        </tr>
                                    ) : (
                                        dosisPaciente.map((dosis, idx) => {
                                            const fechaAp = dosis.fecha_aplicacion || dosis.fecha;
                                            const fechaFormateada = fechaAp
                                                ? new Date(fechaAp).toLocaleDateString('es-VE')
                                                : '------';
                                            const estadoTexto = dosis.estatus || dosis.estado || 'Activa';
                                            const claseBadge = estadoTexto.toLowerCase().includes('inactiv')
                                                ? 'estado-inactiva'
                                                : estadoTexto.toLowerCase().includes('pendient')
                                                ? 'estado-pendiente'
                                                : 'estado-activa';

                                            return (
                                                <tr key={dosis.id_dosis || idx}>
                                                    <td>{dosis.nombre_vacuna}</td>
                                                    <td>{dosis.lote || dosis.numero_lote || 'N/A'}</td>
                                                    <td>{fechaFormateada}</td>
                                                    <td>
                                                        <span className={`badge-estado ${claseBadge}`}>{estadoTexto}</span>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </>
                    )}

                </div>

            </main>
        </div>
    );
}