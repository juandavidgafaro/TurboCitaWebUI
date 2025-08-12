import React, { useState } from 'react';
import { SeccionInicio } from '../../../compartido/componentes/Secciones/Inicio';
import { RegistroClienteForm } from '../componentes/RegistroClienteForm';
import { Notificacion } from '../../../compartido/componentes/UI/Notificacion';
import { servicioTurboCitaAPI } from '../../../nucleo/servicios/TurboCitaAPI';
import { MENSAJES } from '../../../nucleo/constantes/MensajesCons';
import type { ModeloCliente } from '../../../nucleo/modelos/ModeloCliente';

export const RegistroClientePg: React.FC = () => {
  const [cargando, setCargando] = useState(false);
  const [notificacion, setNotificacion] = useState({
    abierto: false,
    titulo: '',
    mensaje: '',
  });

  const manejarEnvio = async (datosFormulario: ModeloCliente) => {
    setCargando(true);
    
    try {
      const respuesta = await servicioTurboCitaAPI.registrarCliente(datosFormulario);
      
      if (respuesta.success) {
        setNotificacion({
          abierto: true,
          titulo: 'Registro Exitoso',
          mensaje: MENSAJES.EXITO.CLIENTE_REGISTRADO,
        });
      } else {
        setNotificacion({
          abierto: true,
          titulo: 'Error',
          mensaje: respuesta.error || MENSAJES.ERROR.ERROR_GENERAL,
        });
      }
    } catch (error) {
      setNotificacion({
        abierto: true,
        titulo: 'Error',
        mensaje: MENSAJES.ERROR.ERROR_GENERAL,
      });
    } finally {
      setCargando(false);
    }
  };

  const manejarCerrarNotificacion = () => {
    setNotificacion(prev => ({ ...prev, abierto: false }));
  };

  return (
    <SeccionInicio>
      <RegistroClienteForm onSubmit={manejarEnvio} cargando={cargando} />
      <Notificacion
        abierto={notificacion.abierto}
        titulo={notificacion.titulo}
        mensaje={notificacion.mensaje}
        onCerrar={manejarCerrarNotificacion}
      />
    </SeccionInicio>
  );
}; 