import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './RegistroEnvioVacunas.css';

const API_URL = 'http://localhost:3000/api';

export default function RegistroEnvioVacunas({ onNavigate }) {
    const initialState = {
        idEstado: '',
        loteVacuna: '',
        idVacuna: '',
        cantidad: ''
    };

    const [formData, setFormData] = useState(initialState);
    const [estados, setEstados] = useState([]);
    const [vacunas, setVacunas] = useState([]);
    const [dosisCatalogo, setDosisCatalogo] = useState([]);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        const cargarCatalogos = async () => {
            try {
                const [resEstados, resVacunas, resDosis] = await Promise.allSettled([
                    fetch(`${API_URL}/estados`),
                    fetch(`${API_URL}/vacunas`),
                    fetch(`${API_URL}/dosis`)
                ]);

                if (resEstados.status === 'fulfilled' && resEstados.value.ok) {
                    const dataEstados = await resEstados.value.json();
                    if (Array.isArray(dataEstados)) setEstados(dataEstados);
                }

                if (resVacunas.status === 'fulfilled' && resVacunas.value.ok) {
                    const dataVacunas = await resVacunas.value.json();
                    if (Array.isArray(dataVacunas)) setVacunas(dataVacunas);
                }

                if (resDosis.status === 'fulfilled' && resDosis.value.ok) {
                    const dataDosis = await resDosis.value.json();
                    if (Array.isArray(dataDosis)) setDosisCatalogo(dataDosis);
                }
            } catch (error) {
                console.error('Error cargando estados y vacunas:', error);
            }
        };

        cargarCatalogos();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleReset = () => {
        setFormData(initialState);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const cantidadNum = Number(formData.cantidad);

        if (cantidadNum <= 0) {
            Swal.fire('Cantidad inválida', 'Ingresa una cantidad de dosis mayor a 0.', 'warning');
            return;
        }

        const estadoObj = estados.find((est) => String(est.id_estado) === String(formData.idEstado));
        const vacunaObj = vacunas.find(
            (v) => String(v.id_vacunas || v.id_vacuna) === String(formData.idVacuna)
        );

        if (!estadoObj || !vacunaObj) {
            Swal.fire('Selección requerida', 'Selecciona un estado destino y un biológico válido.', 'warning');
            return;
        }

        const nombreEstado = estadoObj.nombre;
        const nombreVacuna = vacunaObj.nombre || vacunaObj.nombre_vacuna;
        const idVacunaReal = vacunaObj.id_vacunas || vacunaObj.id_vacuna;
        const idDosisRef = dosisCatalogo.length > 0 ? dosisCatalogo[0].id_dosis : null;

        setEnviando(true);
        try {
            const payload = {
                destino: nombreEstado,
                fecha: new Date().toISOString().split('T')[0],
                lote: formData.loteVacuna.trim(),
                vacuna: nombreVacuna,
                cantidad: cantidadNum,
                id_estado: Number(estadoObj.id_estado),
                id_vacunas: Number(idVacunaReal),
                id_dosis: idDosisRef
            };

            const respuesta = await fetch(`${API_URL}/ministerio`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!respuesta.ok) {
                const errData = await respuesta.json().catch(() => ({}));
                throw new Error(errData.error || errData.mensaje || `Error HTTP ${respuesta.status}`);
            }

            await Swal.fire({
                title: '¡Envío Registrado!',
                text: `Se enviaron ${cantidadNum} dosis (${nombreVacuna}, Lote: ${formData.loteVacuna}) hacia el estado ${nombreEstado}.`,
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });

            handleReset();
        } catch (error) {
            Swal.fire(
                'Error al registrar envío',
                error.message || 'No se pudo guardar en la tabla ministerio.',
                'error'
            );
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
                <a href="#envio" onClick={(e) => irA(e, 'registro-envio.html')} className="activo">Envío de Vacunas</a>
                <a href="#distribucion" onClick={(e) => irA(e, 'distribucion-regional.html')}>Distribución Subregional</a>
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
                        <label htmlFor="idEstado" className="info-label">Estado Destino (Subregión):</label>
                        <select
                            id="idEstado"
                            className="info-input"
                            value={formData.idEstado}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Seleccione el estado de destino...</option>
                            {estados.map((est) => (
                                <option key={est.id_estado} value={est.id_estado}>
                                    {est.nombre}
                                </option>
                            ))}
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
                            <label htmlFor="idVacuna" className="info-label">Nombre del Biológico / Vacuna:</label>
                            <select
                                id="idVacuna"
                                className="info-input"
                                value={formData.idVacuna}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Seleccione el biológico...</option>
                                {vacunas.map((v) => {
                                    const idVal = v.id_vacunas || v.id_vacuna;
                                    return (
                                        <option key={idVal} value={idVal}>
                                            {v.nombre || v.nombre_vacuna}
                                        </option>
                                    );
                                })}
                            </select>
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
                        <button type="submit" className="btn btn-enviar" disabled={enviando}>
                            <i className="fa-solid fa-paper-plane"></i> {enviando ? 'Registrando...' : 'Registrar y Enviar'}
                        </button>
                    </div>

                </form>
            </main>
        </div>
    );
}