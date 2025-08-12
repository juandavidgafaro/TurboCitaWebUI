import React, { useState, useEffect } from "react";
import {
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { Notificacion } from "../../../compartido/componentes/UI/Notificacion";
import { SeccionInicio } from "../../../compartido/componentes/Secciones/Inicio";

interface Cliente {
  id: string;
  nombres: string;
  apellidos: string;
  tipoDocumento: string;
  numeroDocumento: string;
  direccion: string;
  correoElectronico: string;
  celular: string;
}

export const EditarClientePG: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cliente: Cliente | undefined = location.state?.cliente;

  useEffect(() => {
    if (!cliente) {
      navigate("/clientes/consultar");
    }
  }, [cliente, navigate]);

  const [datos, setDatos] = useState({
    direccion: cliente?.direccion || "",
    correoElectronico: cliente?.correoElectronico || "",
    celular: cliente?.celular || "",
  });

  const [notificacion, setNotificacion] = useState({
    abierto: false,
    mensaje: "",
    titulo: "",
    tipo: "success",
  });

  const manejadorCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const manejadorGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!datos.direccion || !datos.correoElectronico || !datos.celular) {
      setNotificacion({
        abierto: true,
        mensaje: "Todos los campos editables son obligatorios.",
        titulo: "Error",
        tipo: "error",
      });
      return;
    }

    setNotificacion({
      abierto: true,
      mensaje: "Datos del cliente actualizados correctamente.",
      titulo: "Éxito",
      tipo: "success",
    });
    setTimeout(() => {
      navigate("/clientes/consultar");
    }, 1500);
  };

  if (!cliente) return null;

  return (
    <SeccionInicio>
      <Paper sx={{ maxWidth: 700, mx: "auto", mt: 4, p: 3, borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h4" align="center" fontWeight="bold" mb={3}>
          Editar Cliente
        </Typography>
        <form onSubmit={manejadorGuardar}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Nombres"
                value={cliente.nombres}
                fullWidth
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Apellidos"
                value={cliente.apellidos}
                fullWidth
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Tipo de Documento"
                value={cliente.tipoDocumento}
                fullWidth
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Número de Documento"
                value={cliente.numeroDocumento}
                fullWidth
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Dirección"
                name="direccion"
                value={datos.direccion}
                onChange={manejadorCambio}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Correo Electrónico"
                name="correoElectronico"
                value={datos.correoElectronico}
                onChange={manejadorCambio}
                fullWidth
                required
                type="email"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Celular"
                name="celular"
                value={datos.celular}
                onChange={manejadorCambio}
                fullWidth
                required
                type="tel"
              />
            </Grid>
          </Grid>
          <Box mt={4} display="flex" justifyContent="flex-end">
            <Button
              variant="outlined"
              color="secondary"
              sx={{ mr: 2 }}
              onClick={() => navigate("/clientes/consultar")}
            >
              Cancelar
            </Button>
            <Button variant="contained" color="primary" type="submit">
              Guardar Cambios
            </Button>
          </Box>
        </form>
      </Paper>
      <Notificacion
        abierto={notificacion.abierto}
        mensaje={notificacion.mensaje}
        titulo={notificacion.titulo}
        tipo={notificacion.tipo as "success" | "error"}
        onCerrar={() => setNotificacion({ ...notificacion, abierto: false })}
      />
    </SeccionInicio>
  );
};