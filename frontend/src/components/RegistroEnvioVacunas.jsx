import React, { useState } from 'react';
import './RegistroEnvioVacunas.css';

export default function RegistroEnvioVacunas({ onNavigate }) {
    const initialState = {
        estadoDestino: '',
        loteVacuna: '',
        nombreVacuna: '',
        cantidad: ''
    };

    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData(initialState);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Envío de ${formData.cantidad} dosis (${formData.nombreVacuna}, Lote: ${formData.loteVacuna}) registrado con éxito hacia el estado ${formData.estadoDestino}!`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="registro-envio-root">
            {/* Cabecera Institucional Unificada */}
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
                <a href="#centros" onClick={(e) => irA(e, 'registro-centro.html')}>Centros de Salud</a>
                <a href="#master" onClick={(e) => irA(e, 'panel-master.html')}>Panel Máster</a>
                <a href="#solicitudes" onClick={(e) => irA(e, 'solicitudes.html')}>Solicitud Cita</a>
                <a href="#gestion" onClick={(e) => irA(e, 'gestion-solicitudes.html')}>Gestión Citas</a>
                <a href="#historial" onClick={(e) => irA(e, 'historial-master.html')}>Historial Clínico</a>
                <a href="#validacion" onClick={(e) => irA(e, 'validacion-comprobante.html')}>Validación</a>
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')}>Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
                {/* Puedes añadir una ruta nueva si gustas para este envío, o dejar la navegación base */}
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <i className="fa-solid fa-truck-medical" style={{ color: 'var(--primary)' }}></i>
                <h1>Logística y Distribución Nacional</h1>
            </div>

            {/* Contenedor Principal del Formulario */}
            <main className="container">
                <h2><i className="fa-solid fa-boxes-packing" style={{ color: 'var(--primary)' }}></i> Registro de Envío de Vacunas</h2>

                <form onSubmit={handleSubmit}>

                    {/* Estado Destino (Subregión) */}
                    <div className="info-group">
                        <label htmlFor="estadoDestino" className="info-label">Estado Destino (Subregión):</label>
                        <select
                            id="estadoDestino"
                            className="info-input"
                            value={formData.estadoDestino}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Seleccione el estado de destino...</option>
                            <option value="Amazonas">Amazonas</option>
                            <option value="Anzoátegui">Anzoátegui</option>
                            <option value="Apure">Apure</option>
                            <option value="Aragua">Aragua</option>
                            <option value="Barinas">Barinas</option>
                            <option value="Bolívar">Bolívar</option>
                            <option value="Carabobo">Carabobo</option>
                            <option value="Cojedes">Cojedes</option>
                            <option value="Delta Amacuro">Delta Amacuro</option>
                            <option value="Distrito Capital">Distrito Capital</option>
                            <option value="Falcón">Falcón</option>
                            <option value="Guárico">Guárico</option>
                            <option value="Lara">Lara</option>
                            <option value="Mérida">Mérida</option>
                            <option value="Miranda">Miranda</option>
                            <option value="Monagas">Monagas</option>
                            <option value="Nueva Esparta">Nueva Esparta</option>
                            <option value="Portuguesa">Portuguesa</option>
                            <option value="Sucre">Sucre</option>
                            <option value="Táchira">Táchira</option>
                            <option value="Trujillo">Trujillo</option>
                            <option value="La Guaira">La Guaira</option>
                            <option value="Yaracuy">Yaracuy</option>
                            <option value="Zulia">Zulia</option>
                        </select>
                    </div>

                    {/* Fila: Lote y Nombre de la Vacuna */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '0.5rem' }}>
                        <div className="info-group">
                            <label htmlFor="loteVacuna" className="info-label">Número de Lote:</label>
                            <input
                                type="text"
                                id="loteVacuna"
                                className="info-input"
                                placeholder="Ej: LOTE-ENV-8849"
                                value={formData.loteVacuna}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="info-group">
                            <label htmlFor="nombreVacuna" className="info-label">Nombre del Biológico / Vacuna:</label>
                            <input
                                type="text"
                                id="nombreVacuna"
                                className="info-input"
                                placeholder="Ej: Fiebre Amarilla / Pentavalente"
                                value={formData.nombreVacuna}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Cantidad a Enviar */}
                    <div className="info-group">
                        <label htmlFor="cantidad" className="info-label">Cantidad de Dosis a Enviar:</label>
                        <input
                            type="number"
                            id="cantidad"
                            className="info-input"
                            placeholder="Ej: 1500"
                            min="1"
                            value={formData.cantidad}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-acciones">
                        <button type="button" onClick={handleReset} className="btn btn-limpiar">Limpiar</button>
                        <button type="submit" className="btn btn-enviar">
                            <i className="fa-solid fa-paper-plane"></i> Registrar y Enviar
                        </button>
                    </div>

                </form>
            </main>
        </div>
    );
}