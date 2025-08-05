import React, { useState } from 'react';
import { SeccionInicio } from '../../../compartido/componentes/Secciones/Inicio';
import { VehiculoForm } from '../componentes/VehiculoForm';
import { Notificaion } from '../../../compartido/componentes/UI/Notificacion';
import { servicioTurboCitaAPI } from '../../../nucleo/servicios/TurboCitaAPI';
import { MESSAGES } from '../../../nucleo/constants';
import type { ModeloVehiculo } from '../../../nucleo/modelos/ModeloVehiculo';

export const RegistroVehiculoPage: React.FC = () => {
  const [cargando, setCargando] = useState(false);
  const [notificacion, setNotificacion] = useState({
    abierto: false,
    titulo: '',
    mensaje: '',
  });

  const manejarEnvio = async (datosFormulario: ModeloVehiculo) => {
/*     setCargando(true);
    
    try {
      const respuesta = await servicioTurboCitaAPI.registrarVehiculo(datosFormulario);
      
      if (respuesta.success) {
        setNotificacion({
          abierto: true,
          titulo: 'Registro Exitoso',
          mensaje: MESSAGES.SUCCESS.VEHICULO_REGISTRADO,
        });
      } else {
        setNotificacion({
          abierto: true,
          titulo: 'Error',
          mensaje: respuesta.error || MESSAGES.ERROR.GENERAL_ERROR,
        });
      }
    } catch (error) {
      setNotificacion({
        abierto: true,
        titulo: 'Error',
        mensaje: MESSAGES.ERROR.GENERAL_ERROR,
      });
    } finally {
      setCargando(false);
    } */
  };

  const manejarCerrarNotificacion = () => {
    setNotificacion(prev => ({ ...prev, abierto: false }));
  };

  return (
    <SeccionInicio>
      <VehiculoForm onSubmit={manejarEnvio} cargando={cargando} />
      <Notificaion
        abierto={notificacion.abierto}
        titulo={notificacion.titulo}
        mensaje={notificacion.mensaje}
        onCerrar={manejarCerrarNotificacion}
      />
    </SeccionInicio>
  );
}; 