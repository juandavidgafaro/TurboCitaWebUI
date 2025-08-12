import React, { useState } from 'react';
import { SeccionInicio } from '../../../compartido/componentes/Secciones/Inicio';
import { VehiculoForm } from '../componentes/VehiculoForm';
import { Notificacion } from '../../../compartido/componentes/UI/Notificacion';
import { servicioTurboCitaAPI } from '../../../nucleo/servicios/TurboCitaAPI';
import type { ModeloVehiculo } from '../../../nucleo/modelos/ModeloVehiculo';
import { useParams } from 'react-router-dom';
import { MENSAJES } from '../../../nucleo';


export const RegistroVehiculoPg: React.FC = () => {
  const { clienteId } = useParams();

  const [cargando, setCargando] = useState(false);
  const [notificacion, setNotificacion] = useState({
    abierto: false,
    titulo: '',
    mensaje: '',
    tipo: ''
  });

  const manejarEnvio = async (datosVehiculo: ModeloVehiculo) => {
    setCargando(true);
    
    try {

      datosVehiculo.clienteId = Number(clienteId);
      const respuesta = await servicioTurboCitaAPI.registrarVehiculo(datosVehiculo);
      
      if (respuesta.success) {
        setNotificacion({
          abierto: true,
          titulo: 'Registro Exitoso',
          mensaje: MENSAJES.EXITO.VEHICULO_REGISTRADO,
          tipo: 'exito'
        });
      } else {
        setNotificacion({
          abierto: true,
          titulo: 'Error',
          mensaje: respuesta.error || MENSAJES.ERROR.ERROR_GENERAL,
          tipo: 'error'
        });
      }
    } catch (error) {
      setNotificacion({
        abierto: true,
        titulo: 'Error',
        mensaje: MENSAJES.ERROR.ERROR_GENERAL,
        tipo: 'error'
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
      <VehiculoForm onSubmit={manejarEnvio} cargando={cargando} />
      <Notificacion
        abierto={notificacion.abierto}
        titulo={notificacion.titulo}
        tipo={notificacion.tipo}
        mensaje={notificacion.mensaje}
        onCerrar={manejarCerrarNotificacion}
      />
    </SeccionInicio>
  );
}; 