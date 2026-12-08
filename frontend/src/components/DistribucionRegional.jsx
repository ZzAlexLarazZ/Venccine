import React, { useState } from 'react';
import './DistribucionRegional.css';

export default function DistribucionRegional({ onNavigate }) {
    // Estado para el formulario de distribución hacia los centros
    const [formData, setFormData] = useState({
        centroSalud: '',
        vacunaDistribucion: '',
        loteVacuna: '',
        cantidadDistribuir: ''
    });

    // Inventario simulado de lo que el Ministerio envió a la Subregión (Límites)
    const inventarioMinisterio = [
        { id: 1, vacuna: 'Fiebre Amarilla', lote: 'LOTE-ENV-8849', cantidadTotal: 1500, disponible: 1200 },
        { id: 2, vacuna: 'Pentavalente', lote: 'PV-9012-XT', cantidadTotal: 2500, disponible: 2100 },
        { id: 3, vacuna: 'Hepatitis B', lote: 'HB-3021-AZ', cantidadTotal: 1000, disponible: 850 },
        { id: 4, vacuna: 'Toxoide Tetánico', lote: 'TT-4412-CC', cantidadTotal: 3000, disponible: 2750 }
    ];

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData({
            centroSalud: '',
            vacunaDistribucion: '',
            loteVacuna: '',
            cantidadDistribuir: ''
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Distribución exitosa! Se enviaron ${formData.cantidadDistribuir} dosis de ${formData.vacunaDistribucion} (Lote: ${formData.loteVacuna}) al ${formData.centroSalud}.`);
    };

    const irA = (e, vista) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(vista);
        }
    };

    return (
        <div className="distribucion-regional-root">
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
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')} className="activo">Distribución Subregional</a>
                <a href="#login" onClick={(e) => irA(e, 'login')} style={{ color: '#dc2626' }}>Acceso / Salir</a>
            </nav>

            {/* Título de Sección */}
            <div className="titulo">
                <i className="fa-solid fa-network-wired" style={{ color: 'var(--primary)' }}></i>
                <h1>Gestión Subregional - Distribución a Centros de Salud</h1>
            </div>

            {/* Contenedor Principal */}
            <main className="container-distribucion">

                {/* Sección 1: Inventario Disponible del Ministerio */}
                <section className="seccion-panel">
                    <h2><i className="fa-solid fa-warehouse" style={{ color: 'var(--primary)' }}></i> Lotes Recibidos del Ministerio (Límite Disponible)</h2>
                    <p className="descripcion-panel">Consulte los biológicos enviados por el nivel central a su subregión antes de realizar la distribución.</p>

                    <div className="tabla-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Vacuna / Biológico</th>
                                    <th>Número de Lote</th>
                                    <th>Cantidad Total Recibida</th>
                                    <th>Disponible Actual</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inventarioMinisterio.map((item) => (
                                    <tr key={item.id}>
                                        <td><strong>{item.vacuna}</strong></td>
                                        <td><code>{item.lote}</code></td>
                                        <td>{item.cantidadTotal} dosis</td>
                                        <td><span className="badge-disponible">{item.disponible} dosis</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Sección 2: Formulario de Distribución a Centros */}
                <section className="seccion-panel" style={{ marginTop: '2rem' }}>
                    <h2><i className="fa-solid fa-paper-plane" style={{ color: 'var(--primary)' }}></i> Asignación de Dosis al Centro de Salud</h2>

                    <form onSubmit={handleSubmit}>

                        {/* Centro de Salud Destino */}
                        <div className="info-group">
                            <label htmlFor="centroSalud" className="info-label">Centro de Salud Destino:</label>
                            <select
                                id="centroSalud"
                                className="info-input"
                                value={formData.centroSalud}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Seleccione el centro de salud...</option>
                                <option value="Hospital General del Estado - Sede Principal">Hospital General del Estado - Sede Principal</option>
                                <option value="Ambulatorio Urbano Tipo II - San Benito">Ambulatorio Urbano Tipo II - San Benito</option>
                                <option value="Centro Clínico Popular La Candelaria">Centro Clínico Popular La Candelaria</option>
                                <option value="Consultorio Popular Barrio Adentro - Sector Sur">Consultorio Popular Barrio Adentro - Sector Sur</option>
                            </select>
                        </div>

                        {/* Vacuna a Distribuir y Lote */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            <div className="info-group">
                                <label htmlFor="vacunaDistribucion" className="info-label">Vacuna a Distribuir:</label>
                                <select
                                    id="vacunaDistribucion"
                                    className="info-input"
                                    value={formData.vacunaDistribucion}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione la vacuna...</option>
                                    <option value="Fiebre Amarilla">Fiebre Amarilla</option>
                                    <option value="Pentavalente">Pentavalente</option>
                                    <option value="Hepatitis B">Hepatitis B</option>
                                    <option value="Toxoide Tetánico">Toxoide Tetánico</option>
                                </select>
                            </div>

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
                        </div>

                        {/* Cantidad a Distribuir */}
                        <div className="info-group">
                            <label htmlFor="cantidadDistribuir" className="info-label">Cantidad de Dosis a Distribuir:</label>
                            <input
                                type="number"
                                id="cantidadDistribuir"
                                className="info-input"
                                placeholder="Ej: 300 (No mayor al disponible)"
                                min="1"
                                value={formData.cantidadDistribuir}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Botones de Acción */}
                        <div className="form-acciones">
                            <button type="button" onClick={handleReset} className="btn btn-limpiar">Limpiar</button>
                            <button type="submit" className="btn btn-enviar">
                                <i className="fa-solid fa-share-nodes"></i> Distribuir a Centro
                            </button>
                        </div>

                    </form>
                </section>

            </main>
        </div>
    );
}