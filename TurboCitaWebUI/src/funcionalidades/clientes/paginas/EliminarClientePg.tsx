import React, { useState } from 'react';
import { Box, Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { SeccionInicio } from '../../../compartido/componentes/Secciones/Inicio';
import { ConsultarClienteForm } from '../componentes/ConsultarClienteForm';
import { VerInformacionClienteForm } from '../componentes/VerInformacionClienteForm';
import { Notificacion } from '../../../compartido/componentes/UI/Notificacion';
import { servicioTurboCitaAPI } from '../../../nucleo/servicios/TurboCitaAPI';
import type { ModeloCliente } from '../../../nucleo/modelos/ModeloCliente';
import { MENSAJES } from '../../../nucleo';

export const EliminarClientePg: React.FC = () => {

  const [tipoDocumento, setTipoDocumento] = useState<string>('');
  const [numeroDocumento, setNumeroDocumento] = useState<string>('');
  const [errores, setErrores] = useState<{ tipoDocumento?: string; numeroDocumento?: string }>({});

  const [clienteInfo, setClienteInfo] = useState<ModeloCliente | null>(null);
  const [dialogoConfirmacion, setDialogoConfirmacion] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [notificacionAbierta, setNotificacionAbierta] = useState(false);
  const [tituloNotificacion, setTituloNotificacion] = useState('');
  const [mensajeNotificacion, setMensajeNotificacion] = useState('');
  const [tipoNotificacion, setTipoNotificacion] = useState<'exito' | 'error'>('exito');

  const navegar = useNavigate();

  const validar = () => {
    const nuevosErrores: { tipoDocumento?: string; numeroDocumento?: string } = {};
    if (!tipoDocumento) nuevosErrores.tipoDocumento = MENSAJES?.ERROR?.CAMPO_REQUERIDO || 'Campo requerido';
    if (!numeroDocumento.trim()) nuevosErrores.numeroDocumento = MENSAJES?.ERROR?.CAMPO_REQUERIDO || 'Campo requerido';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const mostrarNotificacion = (titulo: string, mensaje: string, tipo: 'exito' | 'error') => {
    setTituloNotificacion(titulo);
    setMensajeNotificacion(mensaje);
    setTipoNotificacion(tipo);
    setNotificacionAbierta(true);
  };

  const consultarCliente = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    setCargando(true);
    setClienteInfo(null);

    try {
      const respuesta = await servicioTurboCitaAPI.consultarClientePorIdentificacion({
        tipoDocumento,
        numeroDocumento
      });

      if (respuesta.success && respuesta.data) {
        setClienteInfo(respuesta.data);
      } else {
        mostrarNotificacion('Consulta fallida', respuesta.error || 'El cliente no existe.', 'error');
      }
    } catch {
      mostrarNotificacion('Error', 'Error al consultar el cliente.', 'error');
    } finally {
      setCargando(false);
    }
  };

  const confirmarEliminacion = () => setDialogoConfirmacion(true);

  const eliminarCliente = async () => {
    if (!clienteInfo?.id) return;
    setCargando(true);
    try {
      const respuesta = await servicioTurboCitaAPI.eliminarCliente(clienteInfo.id);
      if (respuesta.success) {
        mostrarNotificacion('Eliminación exitosa', MENSAJES?.EXITO?.ELIMINAR_CLIENTE || 'Cliente eliminado.', 'exito');
        setClienteInfo(null);
        setTimeout(() => navegar('/clientes'), 1500);
      } else {
        mostrarNotificacion('Error', respuesta.error || MENSAJES?.ERROR?.ERROR_GENERAL || 'Error al eliminar.', 'error');
      }
    } catch {
      mostrarNotificacion('Error', MENSAJES?.ERROR?.ERROR_GENERAL || 'Error al eliminar.', 'error');
    } finally {
      setCargando(false);
      setDialogoConfirmacion(false);
    }
  };

  return (
    <SeccionInicio>
      <Paper sx={{ maxWidth: 800, mx: 'auto', mt: 4, p: 3, borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h4" align="center" fontWeight="bold" mb={3}>
          Eliminar Cliente
        </Typography>

        <ConsultarClienteForm
          tipoDocumento={tipoDocumento}
            numeroDocumento={numeroDocumento}
            errores={errores}
            onTipoDocumentoChange={setTipoDocumento}
            onNumeroDocumentoChange={setNumeroDocumento}
            onSubmit={consultarCliente}
            cargando={cargando}
        />

        {clienteInfo && (
          <>
            <Box mt={4}>
              <VerInformacionClienteForm informacionCliente={clienteInfo} />
            </Box>
            <Box mt={3} display="flex" justifyContent="center">
              <Button
                variant="contained"
                color="error"
                onClick={confirmarEliminacion}
                disabled={cargando}
              >
                Eliminar Cliente
              </Button>
            </Box>
          </>
        )}
      </Paper>

      <Dialog open={dialogoConfirmacion} onClose={() => !cargando && setDialogoConfirmacion(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Está seguro de eliminar este cliente?
          </Typography>
          <Typography>Esta acción no se puede deshacer.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogoConfirmacion(false)} disabled={cargando}>Cancelar</Button>
          <Button onClick={eliminarCliente} color="error" variant="contained" disabled={cargando}>
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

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

export default EliminarClientePg;