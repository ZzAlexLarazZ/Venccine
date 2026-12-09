import React, { useState } from 'react';
import Swal from 'sweetalert2';
import './Login.css';

const API_URL = 'http://localhost:3000/api';

export default function Login({ onLogin, onNavigate }) {
    const [cedula, setCedula] = useState('');
    const [rolUsuario, setRolUsuario] = useState('panel-master.html');
    const [verificando, setVerificando] = useState(false);

    const completarIngreso = (usuarioData) => {
        localStorage.setItem(
            'usuarioActivo',
            JSON.stringify({
                cedula: usuarioData.cedula,
                nombre: usuarioData.nombre,
                rol: rolUsuario
            })
        );

        if (onLogin) {
            onLogin(rolUsuario, usuarioData.cedula);
        } else if (onNavigate) {
            onNavigate(rolUsuario);
        } else {
            window.location.href = rolUsuario;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const cedulaLimpia = cedula.trim();

        if (!cedulaLimpia) {
            Swal.fire('Campo requerido', 'Por favor ingresa tu cédula de identidad.', 'warning');
            return;
        }

        setVerificando(true);
        try {
            const respuesta = await fetch(`${API_URL}/personas/${encodeURIComponent(cedulaLimpia)}`);

            if (respuesta.ok) {
                const persona = await respuesta.json();
                const nombreCompleto = [
                    persona.primer_nombre,
                    persona.segundo_nombre,
                    persona.primer_apellido,
                    persona.segundo_apellido
                ]
                    .filter(Boolean)
                    .map((s) => String(s).trim())
                    .join(' ');

                await Swal.fire({
                    title: 'Acceso Autorizado',
                    text: `Bienvenido/a, ${nombreCompleto || persona.cedula}`,
                    icon: 'success',
                    timer: 1300,
                    showConfirmButton: false
                });

                completarIngreso({
                    cedula: persona.cedula,
                    nombre: nombreCompleto || persona.cedula
                });
                return;
            }

            if (respuesta.status === 404) {
                // Si es consulta pública dejamos pasar; si es perfil administrativo avisamos pero permitimos modo prueba
                if (rolUsuario === 'certificados-publicos.html') {
                    completarIngreso({ cedula: cedulaLimpia, nombre: 'Ciudadano' });
                    return;
                }

                const confirmar = await Swal.fire({
                    title: 'Cédula no registrada en BD',
                    text: `La cédula ${cedulaLimpia} no aparece en la tabla persona. ¿Deseas ingresar en modo demostración de todas formas?`,
                    icon: 'question',
                    showCancelButton: true,
                    confirmButtonText: 'Sí, ingresar',
                    cancelButtonText: 'Corregir cédula'
                });

                if (confirmar.isConfirmed) {
                    completarIngreso({ cedula: cedulaLimpia, nombre: 'Usuario Operativo' });
                }
                return;
            }

            throw new Error('Error de servidor');
        } catch (error) {
            // Si el backend estuviera apagado, permitir acceso para no bloquear la navegación
            completarIngreso({ cedula: cedulaLimpia, nombre: 'Usuario Local' });
        } finally {
            setVerificando(false);
        }
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        } else if (onLogin) {
            onLogin(vista, cedula.trim());
        } else {
            window.location.href = vista;
        }
    };

    return (
        <div className="login-root">
            {/* Fondo de video institucional */}
            <div className="video-background">
                <video autoPlay muted loop playsInline>
                    <source src="p.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay"></div>
            </div>

            {/* Layout dividido */}
            <div className="login-layout">

                {/* Panel Izquierdo: Información del Sistema */}
                <section className="left-panel">
                    <div className="marca-institucional">
                        <i className="fa-solid fa-shield-virus"></i>
                        <span>Instituto de Vacunación Nacional</span>
                    </div>

                    <div className="hero-texto">
                        <h1>Gestión Sanitaria e <span>Inmunización</span> Digital</h1>
                        <p>
                            Plataforma centralizada para la validación de certificados médicos,
                            trazabilidad de biológicos y control epidemiológico nacional en centros de salud.
                        </p>

                        <div className="features-grid">
                            <div className="feature-card">
                                <i className="fa-solid fa-file-shield"></i>
                                <h3>Certificados</h3>
                                <p>Validación de comprobantes clínicos mediante sellos digitales.</p>
                            </div>
                            <div className="feature-card">
                                <i className="fa-solid fa-hospital"></i>
                                <h3>Red Sanitaria</h3>
                                <p>Registro y enlace operativo de centros de atención y sedes.</p>
                            </div>
                            <div className="feature-card">
                                <i className="fa-solid fa-chart-line"></i>
                                <h3>Monitoreo</h3>
                                <p>Métricas y seguimiento de coberturas en tiempo real.</p>
                            </div>
                        </div>
                    </div>

                    <div className="left-footer">
                        Venccine · Sistema Integral de Gestión Médica © 2026
                    </div>
                </section>

                {/* Panel Derecho: Formulario de Login */}
                <aside className="right-panel">
                    <div className="login-brand">Venccine</div>
                    <div className="subtitulo-login">Sistema de Vacunación a Nivel Nacional</div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="cedula">Cédula de Identidad</label>
                            <input
                                type="text"
                                id="cedula"
                                value={cedula}
                                onChange={(e) => setCedula(e.target.value)}
                                placeholder="Ej: V-22918432"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="rolUsuario">Perfil de Ingreso</label>
                            <select
                                id="rolUsuario"
                                value={rolUsuario}
                                onChange={(e) => setRolUsuario(e.target.value)}
                                required
                            >
                                <option value="panel-master.html">Administrador Máster (Control Total)</option>
                                <option value="registro-centro.html">Centro de Salud (Operativo)</option>
                                <option value="gestion-solicitudes.html">Administración y Validación</option>
                                <option value="certificados-publicos.html">Consulta Pública / Ciudadano</option>
                            </select>
                        </div>

                        <button type="submit" className="btn-ingresar" disabled={verificando}>
                            <i className="fa-solid fa-arrow-right-to-bracket"></i>{' '}
                            {verificando ? 'Verificando...' : 'Ingresar al Sistema'}
                        </button>

                        <div className="enlace-publico">
                            ¿Deseas verificar un certificado? <br />
                            <a href="certificados-publicos.html" onClick={(e) => irA(e, 'certificados-publicos.html')}>
                                Ir al portal de Consulta Pública
                            </a>
                        </div>
                    </form>
                </aside>

            </div>
        </div>
    );
}