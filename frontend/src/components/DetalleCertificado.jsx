import React from 'react';
import './DetalleCertificado.css';

export default function DetalleCertificado({ onNavigate }) {

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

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
                                <td>Henrique</td>
                            </tr>
                            <tr>
                                <td>Apellidos del paciente:</td>
                                <td>Capriles Radonski</td>
                            </tr>
                            <tr>
                                <td>Correo Electrónico:</td>
                                <td>henricaprimanguangua@gmail.com</td>
                            </tr>
                            <tr>
                                <td>Cédula de Identidad:</td>
                                <td>V-9.971.631</td>
                            </tr>
                            <tr>
                                <td>Edad:</td>
                                <td>51</td>
                            </tr>
                            <tr>
                                <td>Fecha de Nacimiento:</td>
                                <td>11/07/1972</td>
                            </tr>
                            <tr>
                                <td>Dirección:</td>
                                <td>Distrito Capital, Mun. Libertador, Parroquia San Bernardino</td>
                            </tr>
                            <tr>
                                <td>Número Telefónico:</td>
                                <td>+58 412-0653554</td>
                            </tr>
                            <tr>
                                <td>Tutor Legal:</td>
                                <td>No posee</td>
                            </tr>
                            <tr>
                                <td>Tipo de Sangre:</td>
                                <td>O+</td>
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
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Lesiones Corporales:</td>
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Hematomas Visibles:</td>
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Órganos Afectados:</td>
                                <td>El día 17 de marzo de 2019 presentó cólicos y malestares estomacales producidos por una considerable cantidad de cafeína en su organismo.</td>
                            </tr>
                            <tr>
                                <td>Presencia de ETS:</td>
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Fracturas:</td>
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Registro de Dopaje:</td>
                                <td>No presenta.</td>
                            </tr>
                            <tr>
                                <td>Presencia de Células Cancerígenas:</td>
                                <td>No presenta.</td>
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
                            <tr>
                                <td>Hepatitis B</td>
                                <td>HB-3021</td>
                                <td>22/08/2019</td>
                                <td><span className="badge-estado estado-inactiva">Inactiva</span></td>
                            </tr>
                            <tr>
                                <td>BCG (Tuberculosis)</td>
                                <td>L-84920</td>
                                <td>15/03/2023</td>
                                <td><span className="badge-estado estado-activa">Activa</span></td>
                            </tr>
                            <tr>
                                <td>Polio (IPV)</td>
                                <td>POL-554</td>
                                <td>------</td>
                                <td><span className="badge-estado estado-pendiente">Sin colocar</span></td>
                            </tr>
                            <tr>
                                <td>Pentavalente</td>
                                <td>PV-9012</td>
                                <td>05/01/2024</td>
                                <td><span className="badge-estado estado-activa">Activa</span></td>
                            </tr>
                            <tr>
                                <td>Neumococo Conjugada</td>
                                <td>PCV-118</td>
                                <td>-----</td>
                                <td><span className="badge-estado estado-pendiente">Sin colocar</span></td>
                            </tr>
                            <tr>
                                <td>Rotavirus</td>
                                <td>ROT-773</td>
                                <td>02/06/2020</td>
                                <td><span className="badge-estado estado-inactiva">Inactiva</span></td>
                            </tr>
                            <tr>
                                <td>Tripartita Viral (SRP)</td>
                                <td>SRP-441</td>
                                <td>19/09/2024</td>
                                <td><span className="badge-estado estado-activa">Activa</span></td>
                            </tr>
                            <tr>
                                <td>Fiebre Amarilla</td>
                                <td>FA-6032</td>
                                <td>-----</td>
                                <td><span className="badge-estado estado-pendiente">Sin colocar</span></td>
                            </tr>
                            <tr>
                                <td>Varicela</td>
                                <td>VAR-889</td>
                                <td>28/02/2014</td>
                                <td><span className="badge-estado estado-inactiva">Inactiva</span></td>
                            </tr>
                            <tr>
                                <td>Influenza Estacional</td>
                                <td>INF-204</td>
                                <td>14/05/2025</td>
                                <td><span className="badge-estado estado-activa">Activa</span></td>
                            </tr>
                        </tbody>
                    </table>

                </div>

            </main>
        </div>
    );
}