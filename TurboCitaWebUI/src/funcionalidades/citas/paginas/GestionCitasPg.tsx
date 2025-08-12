import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
} from "@mui/material";
import { Notificacion } from "../../../compartido/componentes/UI/Notificacion";
import { SeccionInicio } from "../../../compartido/componentes/Secciones/Inicio";

const citasEjemplo = [
  { id: "c1", cliente: "Ana Rey", placa: "ABC123", modelo: "Mazda 3", fecha: "2024-07-10" },
  { id: "c2", cliente: "Luis Pérez", placa: "XYZ987", modelo: "Renault Logan", fecha: "2024-07-15" },
];

interface Cita {
  id: string;
  cliente: string;
  placa: string;
  modelo: string;
  fecha: string;
}

export const GestionCitasPg: React.FC = () => {
  const [citas, setCitas] = useState<Cita[]>(citasEjemplo);
  const [notificacion, setNotificacion] = useState({ abierto: false, mensaje: "", titulo: "", tipo: "success" });

  // Modal Crear
  const [modalCrear, setModalCrear] = useState(false);
  const [nuevaCita, setNuevaCita] = useState<Omit<Cita, "id">>({
    cliente: "",
    placa: "",
    modelo: "",
    fecha: "",
  });

  // Modal Editar
  const [modalEditar, setModalEditar] = useState(false);
  const [citaEditando, setCitaEditando] = useState<Cita | null>(null);

  // Modal Eliminar
  const [modalEliminar, setModalEliminar] = useState(false);
  const [citaEliminarId, setCitaEliminarId] = useState<string | null>(null);

  // Crear cita
  const abrirModalCrear = () => setModalCrear(true);
  const cerrarModalCrear = () => {
    setModalCrear(false);
    setNuevaCita({ cliente: "", placa: "", modelo: "", fecha: "" });
  };
  const crearCita = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaCita.cliente || !nuevaCita.placa || !nuevaCita.modelo || !nuevaCita.fecha) {
      setNotificacion({ abierto: true, mensaje: "Todos los campos son obligatorios.", titulo: "Error", tipo: "error" });
      return;
    }
    setCitas((prev) => [
      ...prev,
      { ...nuevaCita, id: Date.now().toString() }
    ]);
    setNotificacion({ abierto: true, mensaje: "Cita creada exitosamente.", titulo: "Éxito", tipo: "success" });
    cerrarModalCrear();
  };

  // Editar cita
  const abrirModalEditar = (cita: Cita) => {
    setCitaEditando(cita);
    setModalEditar(true);
  };
  const cerrarModalEditar = () => {
    setModalEditar(false);
    setCitaEditando(null);
  };
  const guardarEdicion = () => {
    if (
      !citaEditando?.cliente ||
      !citaEditando?.placa ||
      !citaEditando?.modelo ||
      !citaEditando?.fecha
    ) {
      setNotificacion({ abierto: true, mensaje: "Todos los campos son obligatorios.", titulo: "Error", tipo: "error" });
      return;
    }
    setCitas((prev) =>
      prev.map((c) => (c.id === citaEditando.id ? citaEditando : c))
    );
    setNotificacion({ abierto: true, mensaje: "Cita actualizada.", titulo: "Éxito", tipo: "success" });
    cerrarModalEditar();
  };

  // Eliminar cita
  const abrirModalEliminar = (id: string) => {
    setCitaEliminarId(id);
    setModalEliminar(true);
  };
  const cerrarModalEliminar = () => {
    setModalEliminar(false);
    setCitaEliminarId(null);
  };
  const confirmarEliminar = () => {
    if (citaEliminarId) {
      setCitas((prev) => prev.filter((c) => c.id !== citaEliminarId));
      setNotificacion({ abierto: true, mensaje: "Cita eliminada.", titulo: "Éxito", tipo: "success" });
    }
    cerrarModalEliminar();
  };

  return (
    <SeccionInicio>

      <Paper sx={{ maxWidth: 900, mx: "auto", mt: 4, p: 3, borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h4" align="center" fontWeight="bold" mb={3}>
          Gestión de Citas
        </Typography>

        {/* Card para crear cita */}
        <Box
          sx={{
            backgroundColor: "#e3f2fd",
            borderRadius: 2,
            p: 2,
            mb: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="body1" sx={{ mr: 2 }}>
            Si necesitas crear una cita para el vehículo del cliente, haz clic en "Crear Cita".
          </Typography>
          <Button variant="contained" color="primary" onClick={abrirModalCrear}>
            Crear Cita
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Historial/Listado de Citas */}
        <Box>
          <Typography variant="h6" mb={2}>
            Historial de Citas
          </Typography>
          <Paper sx={{ p: 2 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ border: "1px solid #ddd", padding: 8 }}>Cliente</th>
                  <th style={{ border: "1px solid #ddd", padding: 8 }}>Placa</th>
                  <th style={{ border: "1px solid #ddd", padding: 8 }}>Modelo</th>
                  <th style={{ border: "1px solid #ddd", padding: 8 }}>Fecha</th>
                  <th style={{ border: "1px solid #ddd", padding: 8 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.map((cita) => (
                  <tr key={cita.id}>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>{cita.cliente}</td>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>{cita.placa}</td>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>{cita.modelo}</td>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>{cita.fecha}</td>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        color="primary"
                        onClick={() => abrirModalEditar(cita)}
                        sx={{ mr: 1 }}
                      >
                        Editar
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() => abrirModalEliminar(cita.id)}
                      >
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
                {citas.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", padding: 16 }}>
                      No hay citas registradas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Paper>
        </Box>
      </Paper>

      {/* Modal Crear Cita */}
      <Dialog open={modalCrear} onClose={cerrarModalCrear} maxWidth="sm" fullWidth>
        <DialogTitle>Crear Nueva Cita</DialogTitle>
        <form onSubmit={crearCita}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Cliente"
                  fullWidth
                  value={nuevaCita.cliente}
                  onChange={(e) => setNuevaCita({ ...nuevaCita, cliente: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Placa"
                  fullWidth
                  value={nuevaCita.placa}
                  onChange={(e) => setNuevaCita({ ...nuevaCita, placa: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Modelo"
                  fullWidth
                  value={nuevaCita.modelo}
                  onChange={(e) => setNuevaCita({ ...nuevaCita, modelo: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Fecha"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={nuevaCita.fecha}
                  onChange={(e) => setNuevaCita({ ...nuevaCita, fecha: e.target.value })}
                  required
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={cerrarModalCrear}>Cancelar</Button>
            <Button type="submit" variant="contained" color="primary">
              Crear
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Modal Editar Cita */}
      <Dialog open={modalEditar} onClose={cerrarModalEditar} maxWidth="sm" fullWidth>
        <DialogTitle>Editar Cita</DialogTitle>
        <DialogContent>
          {citaEditando && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Cliente"
                  fullWidth
                  value={citaEditando.cliente}
                  onChange={(e) =>
                    setCitaEditando({ ...citaEditando, cliente: e.target.value })
                  }
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Placa"
                  fullWidth
                  value={citaEditando.placa}
                  onChange={(e) =>
                    setCitaEditando({ ...citaEditando, placa: e.target.value })
                  }
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Modelo"
                  fullWidth
                  value={citaEditando.modelo}
                  onChange={(e) =>
                    setCitaEditando({ ...citaEditando, modelo: e.target.value })
                  }
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Fecha"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={citaEditando.fecha}
                  onChange={(e) =>
                    setCitaEditando({ ...citaEditando, fecha: e.target.value })
                  }
                  required
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={cerrarModalEditar}>Cancelar</Button>
          <Button variant="contained" color="primary" onClick={guardarEdicion}>
            Guardar Cambios
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal Confirmar Eliminar */}
      <Dialog open={modalEliminar} onClose={cerrarModalEliminar}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Está seguro que desea eliminar esta cita? Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={cerrarModalEliminar}>No</Button>
          <Button variant="contained" color="error" onClick={confirmarEliminar}>
            Sí, eliminar
          </Button>
        </DialogActions>
      </Dialog>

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

export default GestionCitasPg;