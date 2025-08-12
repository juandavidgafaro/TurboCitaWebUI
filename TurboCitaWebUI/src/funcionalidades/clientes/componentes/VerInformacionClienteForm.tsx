import React from 'react';
import { Paper, Typography, Grid } from '@mui/material';
import type { ModeloCliente } from '../../../nucleo/modelos/ModeloCliente';

interface VerInformacionClienteFormProps {
  informacionCliente: ModeloCliente;
}

export const VerInformacionClienteForm: React.FC<VerInformacionClienteFormProps> = ({ 
  informacionCliente: informacion 
}) => {
  return (
    <Paper 
      sx={{ 
        mt: 3, 
        p: 3, 
        borderRadius: 2,
        boxShadow: 2,
        maxWidth: 800,
        mx: "auto"
      }}
    >
      <Typography variant="h6" gutterBottom>
        Información del Cliente
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Nombres
          </Typography>
          <Typography variant="body1">{informacion.nombres}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Apellidos
          </Typography>
          <Typography variant="body1">{informacion.apellidos}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Tipo de Documento
          </Typography>
          <Typography variant="body1">{informacion.tipoDocumento}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Número de Documento
          </Typography>
          <Typography variant="body1">{informacion.numeroDocumento}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Dirección
          </Typography>
          <Typography variant="body1">{informacion.direccion}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Correo Electrónico
          </Typography>
          <Typography variant="body1">{informacion.correoElectronico}</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="subtitle2" color="text.secondary">
            Celular
          </Typography>
          <Typography variant="body1">{informacion.celular}</Typography>
        </Grid>
      </Grid>
    </Paper>
  );
};