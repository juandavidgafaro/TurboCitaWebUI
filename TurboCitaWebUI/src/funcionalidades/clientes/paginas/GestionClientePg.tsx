import React from "react";
import { Box, Typography, Paper, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { SeccionInicio } from "../../../compartido/componentes/Secciones/Inicio";

const GestionClientePg: React.FC = () => {
  const navegar = useNavigate();

  return (
    <SeccionInicio>
      <Paper sx={{ maxWidth: 900, mx: "auto", mt: 4, p: 3, borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h4" align="center" fontWeight="bold" mb={3}>
          Gestión de Clientes
        </Typography>
        <Grid container spacing={3}>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#e3f2fd",
                borderRadius: 2,
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                height: "100%",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="h6" mb={1}>
                Consultar Cliente
              </Typography>
              <Typography variant="body1" mb={2}>
                Consulta la información de los clientes registrados en el sistema.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navegar("/clientes/consultar")}
              >
                Consultar Cliente
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#e8f5e9",
                borderRadius: 2,
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                height: "100%",
                justifyContent: "space-between",
                minHeight: 250,
              }}
            >
              <Typography variant="h6" mb={1}>
                Registrar Cliente
              </Typography>
              <Typography variant="body1" mb={2}>
                Registra un nuevo cliente en el sistema llenando el formulario con los datos requeridos.
              </Typography>
              <Button
                variant="contained"
                sx={{ 
                  backgroundColor: "#4caf50",
                  "&:hover": { 
                    backgroundColor: "#388e3c"
                  } 
                }}
                onClick={() => navegar("/clientes/registro")}
              >
                Registrar Cliente
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#fff3e0",
                borderRadius: 2,
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                height: "100%",
                justifyContent: "space-between",
                minHeight: 250,
              }}
            >
              <Typography variant="h6" mb={1}>
                Editar Cliente
              </Typography>
              <Typography variant="body1" mb={2}>
                Modifica algunos datos del cliente.
              </Typography>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#ff9800", "&:hover": { backgroundColor: "#f57c00" } }}
                onClick={() => navegar("/clientes/editar")}
              >
                Editar Cliente
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={6} >
            <Box
              sx={{
                backgroundColor: "#ffebee",
                borderRadius: 2,
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                height: "100%",
                justifyContent: "space-between",
                minHeight: 250,
              }}
            >
              <Typography variant="h6" mb={1}>
                Eliminar Cliente
              </Typography>
              <Typography variant="body1" mb={2}>
                Elimina el registro del cliente en el sistema.
              </Typography>
              <Button
                variant="contained"
                color="error"
                onClick={() => navegar("/clientes/eliminar")}
              >
                Eliminar Cliente
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </SeccionInicio>
  );
};

export default GestionClientePg;