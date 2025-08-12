import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Notificacion } from "../../../compartido/componentes/UI/Notificacion";
import { SeccionInicio } from "../../../compartido/componentes/Secciones/Inicio";
import { ConsultarClienteForm } from "../componentes/ConsultarClienteForm";
import { servicioTurboCitaAPI } from "../../../nucleo/servicios/TurboCitaAPI";
import type { ModeloCliente } from "../../../nucleo/modelos/ModeloCliente";
import { VerInformacionClienteForm } from "../componentes/VerInformacionClienteForm";

interface ConsultarClientePgProps {
  fuente: string;
}

export const ConsultarClientePg: React.FC<ConsultarClientePgProps> = ({ fuente }) => {
  const [tipoDocumento, setTipoDocumento] = useState("");
  const [numeroDocumento, setNumeroDocumento] = useState("");
  const [errores, setErrores] = useState<{ tipoDocumento?: string; numeroDocumento?: string }>({});
  const [notificacionAbierta, setNotificacionAbierta] = useState(false);
  const [mensajeNotificacion, setMensajeNotificacion] = useState("");
  const [tituloNotificacion, setTituloNotificacion] = useState("");
  const [tipoNotificacion, setTipoNotificacion] = useState<"success" | "error">("success");

  const [clienteInfo, setClienteInfo] = useState< ModeloCliente | null>(null);

  const redirigir = useNavigate();

  const validar = () => {
    const nuevosErrores: { tipoDocumento?: string; numeroDocumento?: string } = {};
    if (!tipoDocumento) nuevosErrores.tipoDocumento = "Campo requerido";
    if (!numeroDocumento.trim()) nuevosErrores.numeroDocumento = "Campo requerido";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const consultarCliente = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validar()) return;

    try {
      const respuesta = await servicioTurboCitaAPI.consultarClientePorIdentificacion(
        {
          tipoDocumento,
          numeroDocumento,
        }
      );

      if (respuesta.success && respuesta.data) {
        procesarRespuestaConsulta(respuesta.data);
      } else {
        errorConsulta();
      }
    } catch (error) {
      errorConsulta();
    }
  };

  function errorConsulta() {
    setTituloNotificacion("Consulta fallida");
    setMensajeNotificacion("error al consultar el cliente.");
    setTipoNotificacion("error");
    setNotificacionAbierta(true);
  }

  function procesarRespuestaConsulta(respuesta: ModeloCliente) {
    if (fuente == "clientes") {
      setClienteInfo(respuesta);
      return;
    } 
    
    if (respuesta.id != null && respuesta.id != 0) {
      validarParaRedireccionar(fuente, respuesta.id);
    }
    
  }

  const validarParaRedireccionar = (fuente: string, clienteId: number) => {
    switch (fuente) {
      case "vehiculos":
        redirigir(`/vehiculos/registro/${clienteId}`);
        break;
      case "citas":
        redirigir("/citas/gestion", { state: { numeroDocumento, tipoDocumento } });
        break;
    }
  };

  return (
    <SeccionInicio>
      <ConsultarClienteForm
        tipoDocumento={tipoDocumento}
        numeroDocumento={numeroDocumento}
        errores={errores}
        onTipoDocumentoChange={setTipoDocumento}
        onNumeroDocumentoChange={setNumeroDocumento}
        onSubmit={consultarCliente}
      />
      {(fuente == "clientes") && clienteInfo && (
        <VerInformacionClienteForm informacionCliente={clienteInfo} />
      )}
      <Notificacion
        abierto={notificacionAbierta}
        mensaje={mensajeNotificacion}
        titulo={tituloNotificacion}
        tipo={tipoNotificacion}
        onCerrar={() => setNotificacionAbierta(false)}
      />
    </SeccionInicio>
  );
};

export default ConsultarClientePg;