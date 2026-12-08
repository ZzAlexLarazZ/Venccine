import React, { useState } from 'react';
import Login from './components/Login';
import PanelMaster from './components/PanelMaster';
import RegistroCentro from './components/RegistroCentro';
import RegistroPaciente from './components/RegistroPaciente';
import CertificadosPublicos from './components/CertificadosPublicos';
import HistorialMaster from './components/HistorialMaster';
import Solicitudes from './components/Solicitudes';
import ValidacionComprobante from './components/ValidacionComprobante';
import DetalleCertificado from './components/DetalleCertificado';
import RegistroVacunacion from './components/RegistroVacunacion';
import GestionSolicitudes from './components/GestionSolicitudes';
import RegistroEnvioVacunas from './components/RegistroEnvioVacunas';
import DistribucionRegional from './components/DistribucionRegional';
import DetalleSolicitud from './components/DetalleSolicitud';

export default function App() {
  // Estado para controlar qué vista se muestra en pantalla. Inicia siempre en 'login'.
  const [vistaActual, setVistaActual] = useState('login');
  const [usuarioActual, setUsuarioActual] = useState(null);

  // Función que maneja el acceso desde el Login
  const handleLogin = (rolSeleccionado, cedula) => {
    setUsuarioActual(cedula);
    setVistaActual(rolSeleccionado);
  };

  // Función opcional para manejar clics en la barra de navegación global si deseas que sea interactiva dentro de React
  // (Intercepta los enlaces para cambiar de vista sin recargar la página completa)
  const handleNavClick = (e, vistaDestino) => {
    e.preventDefault();
    setVistaActual(vistaDestino);
  };

  // Renderizado condicional de la vista activa
  const renderizarVista = () => {
    switch (vistaActual) {
      case 'login':
      case 'login.html':
        return <Login onLogin={handleLogin} />;

      case 'panel-master':
      case 'panel-master.html':
        return <PanelMaster onNavigate={setVistaActual} />;

      case 'registro-centro':
      case 'registro-centro.html':
        return <RegistroCentro onNavigate={setVistaActual} />;

      case 'registro-paciente':
      case 'registro-paciente.html':
        return <RegistroPaciente onNavigate={setVistaActual} />;

      case 'certificados-publicos':
      case 'certificados-publicos.html':
        return <CertificadosPublicos onNavigate={setVistaActual} />;

      case 'historial-master':
      case 'historial-master.html':
        return <HistorialMaster onNavigate={setVistaActual} />;

      case 'solicitudes':
      case 'solicitudes.html':
        return <Solicitudes onNavigate={setVistaActual} />;

      case 'validacion-comprobante':
      case 'validacion-comprobante.html':
        return <ValidacionComprobante onNavigate={setVistaActual} />;

      case 'detalle-certificado':
      case 'detalle-certificado.html':
        return <DetalleCertificado onNavigate={setVistaActual} />;

      case 'registro-vacunacion':
      case 'registro-vacunacion.html':
        return <RegistroVacunacion onNavigate={setVistaActual} />;

      case 'gestion-solicitudes':
      case 'gestion-solicitudes.html':
        return <GestionSolicitudes onNavigate={setVistaActual} />;

      case 'registro-envio':
      case 'registro-envio.html':
        return <RegistroEnvioVacunas onNavigate={setVistaActual} />;

      case 'distribucion-regional':
      case 'distribucion-regional.html':
        return <DistribucionRegional onNavigate={setVistaActual} />;

      case 'detalle-solicitud':
        return <DetalleSolicitud onNavigate={setVistaActual} />;

      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="app-container">
      {renderizarVista()}
    </div>
  );
}