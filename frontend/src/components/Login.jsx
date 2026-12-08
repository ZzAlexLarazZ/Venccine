import React, { useState } from 'react';
import './Login.css'; // O puedes usar tus estilos globales/módulos

export default function Login({ onLogin }) {
    const [cedula, setCedula] = useState('');
    const [rolUsuario, setRolUsuario] = useState('panel-master.html');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Si estás manejando rutas con React Router, aquí harías el navigate correspondiente.
        // Simulando el comportamiento original:
        if (onLogin) {
            onLogin(rolUsuario, cedula);
        } else {
            window.location.href = rolUsuario;
        }
    };

    const irA = (e, vista) => {
        e.preventDefault(); // Evita que el navegador recargue la página
        if (onNavigate) onNavigate(vista);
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
                                placeholder="Ej: V-12345678"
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

                        <button type="submit" className="btn-ingresar">
                            <i className="fa-solid fa-arrow-right-to-bracket"></i> Ingresar al Sistema
                        </button>

                        <div className="enlace-publico">
                            ¿Deseas verificar un certificado? <br />
                            <a href="certificados-publicos.html" onClick={(e) => irA(e, 'certificados-publicos.html')}>Ir al portal de Consulta Pública</a>
                        </div>
                    </form>
                </aside>

            </div>
        </div>
    );
}