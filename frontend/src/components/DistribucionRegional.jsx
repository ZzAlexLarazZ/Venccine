import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './DistribucionRegional.css';

const API_URL = 'http://localhost:3000/api';

export default function DistribucionRegional({ onNavigate }) {
    const [formData, setFormData] = useState({
        centroSalud: '',
        idMinisterio: '',
        loteVacuna: '',
        cantidadDistribuir: ''
    });

    const [centros, setCentros] = useState([]);
    const [inventarioMinisterio, setInventarioMinisterio] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);

    const cargarDatos = async () => {
        setCargando(true);
        try {
            const [resCentros, resMinisterio, resSubregiones] = await Promise.allSettled([
                fetch(`${API_URL}/centros`),
                fetch(`${API_URL}/ministerio`),
                fetch(`${API_URL}/subregiones`)
            ]);

            const listaCentros =
                resCentros.status === 'fulfilled' && resCentros.value.ok ? await resCentros.value.json() : [];
            const listaMinisterio =
                resMinisterio.status === 'fulfilled' && resMinisterio.value.ok ? await resMinisterio.value.json() : [];
            const listaSubregiones =
                resSubregiones.status === 'fulfilled' && resSubregiones.value.ok ? await resSubregiones.value.json() : [];

            setCentros(Array.isArray(listaCentros) ? listaCentros : []);

            const lotesFormateados = (Array.isArray(listaMinisterio) ? listaMinisterio : []).map((item) => {
                const total = Number(item.cantidad || 0);
                // Sumar dosis ya distribuidas de este envío del ministerio
                const distribuido = (Array.isArray(listaSubregiones) ? listaSubregiones : [])
                    .filter((s) => Number(s.id_ministerio) === Number(item.id_ministerio))
                    .reduce((acc, s) => acc + Number(s.cantidad || 0), 0);

                return {
                    id_ministerio: item.id_ministerio,
                    vacuna: item.nombre_vacuna || item.vacuna || 'Biológico',
                    lote: item.lote || 'SIN-LOTE',
                    destinoEstado: item.estado || item.destino || '',
                    cantidadTotal: total,
                    disponible: Math.max(0, total - distribuido)
                };
            });

            setInventarioMinisterio(lotesFormateados);
        } catch (error) {
            console.error('Error cargando datos de distribución:', error);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;

        if (id === 'idMinisterio') {
            const loteMatch = inventarioMinisterio.find(
                (item) => String(item.id_ministerio) === String(value)
            );
            setFormData((prev) => ({
                ...prev,
                idMinisterio: value,
                loteVacuna: loteMatch ? loteMatch.lote : ''
            }));
            return;
        }

        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData({
            centroSalud: '',
            idMinisterio: '',
            loteVacuna: '',
            cantidadDistribuir: ''
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const cantidadNum = Number(formData.cantidadDistribuir);

        if (cantidadNum <= 0) {
            Swal.fire('Cantidad inválida', 'Ingresa una cantidad mayor a 0.', 'warning');
            return;
        }

        const loteSeleccionado = inventarioMinisterio.find(
            (item) => String(item.id_ministerio) === String(formData.idMinisterio)
        );

        if (!loteSeleccionado) {
            Swal.fire('Lote requerido', 'Selecciona un lote recibido del Ministerio.', 'warning');
            return;
        }

        if (cantidadNum > loteSeleccionado.disponible) {
            Swal.fire(
                'Stock insuficiente',
                `Solo hay ${loteSeleccionado.disponible} dosis disponibles para el lote ${loteSeleccionado.lote}.`,
                'error'
            );
            return;
        }

        const centroObj = centros.find((c) => String(c.id_centro) === String(formData.centroSalud));
        if (!centroObj) {
            Swal.fire('Centro requerido', 'Selecciona un centro de salud destino.', 'warning');
            return;
        }

        setEnviando(true);
        try {
            const payload = {
                destino: centroObj.nombre,
                cantidad: cantidadNum,
                lote: formData.loteVacuna.trim(),
                vacuna: loteSeleccionado.vacuna,
                id_centro: Number(centroObj.id_centro),
                id_ministerio: Number(loteSeleccionado.id_ministerio)
            };

            const respuesta = await fetch(`${API_URL}/subregiones`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.error || errData.mensaje || 'Error al registrar la distribución');
            }

            await Swal.fire({
                title: '¡Distribución Exitosa!',
                text: `Se enviaron ${cantidadNum} dosis de ${loteSeleccionado.vacuna} (Lote: ${formData.loteVacuna}) al centro ${centroObj.nombre}.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
            cargarDatos();
        } catch (error) {
            Swal.fire('Error', error.message || 'No se pudo completar la distribución.', 'error');
        } finally {
            setEnviando(false);
        }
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
                                {cargando ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: 'center', padding: '1.2rem' }}>
                                            Cargando inventario subregional...
                                        </td>
                                    </tr>
                                ) : inventarioMinisterio.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: 'center', padding: '1.2rem' }}>
                                            No hay lotes registrados en el Ministerio todavía. Registra uno en "Envío de Vacunas".
                                        </td>
                                    </tr>
                                ) : (
                                    inventarioMinisterio.map((item) => (
                                        <tr key={item.id_ministerio}>
                                            <td>
                                                <strong>{item.vacuna}</strong>
                                                {item.destinoEstado ? ` (${item.destinoEstado})` : ''}
                                            </td>
                                            <td><code>{item.lote}</code></td>
                                            <td>{item.cantidadTotal} dosis</td>
                                            <td><span className="badge-disponible">{item.disponible} dosis</span></td>
                                        </tr>
                                    ))
                                )}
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
                                {centros.map((centro) => (
                                    <option key={centro.id_centro} value={centro.id_centro}>
                                        {centro.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Vacuna / Lote del Ministerio */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            <div className="info-group">
                                <label htmlFor="idMinisterio" className="info-label">Vacuna / Lote del Ministerio:</label>
                                <select
                                    id="idMinisterio"
                                    className="info-input"
                                    value={formData.idMinisterio}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Seleccione el biológico recibido...</option>
                                    {inventarioMinisterio.map((item) => (
                                        <option key={item.id_ministerio} value={item.id_ministerio}>
                                            {item.vacuna} - {item.lote} ({item.disponible} disp.)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="info-group">
                                <label htmlFor="loteVacuna" className="info-label">Número de Lote:</label>
                                <input
                                    type="text"
                                    id="loteVacuna"
                                    className="info-input"
                                    placeholder="Se autocompleta al elegir el lote"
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
                            <button type="submit" className="btn btn-enviar" disabled={enviando}>
                                <i className="fa-solid fa-share-nodes"></i> {enviando ? 'Distribuyendo...' : 'Distribuir a Centro'}
                            </button>
                        </div>

                    </form>
                </section>

            </main>
        </div>
    );
}