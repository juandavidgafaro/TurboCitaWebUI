import React, { useState } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
  Typography,
} from '@mui/material';
import type { ModeloCliente } from '../../../nucleo/modelos/ModeloCliente';
import { TIPOS_DOCUMENTO, MESSAGES } from '../../../nucleo/constants';

interface PropsFormularioCliente {
  onSubmit: (data: ModeloCliente) => void;
  cargando?: boolean;
  onLimpiarFormulario?: () => void;
}

const datosIniciales: ModeloCliente = {
  nombres: '',
  apellidos: '',
  tipoDocumento: '',
  numeroDocumento: '',
  direccion: '',
  correoElectronico: '',
  celular: '',
};

export const ClienteForm: React.FC<PropsFormularioCliente> = ({ onSubmit, cargando = false, onLimpiarFormulario }) => {
  const [datosFormulario, setDatosFormulario] = useState<ModeloCliente>(datosIniciales);
  const [errores, setErrores] = useState<Partial<ModeloCliente>>({});

  const limpiarFormulario = () => {
    setDatosFormulario(datosIniciales);
    setErrores({});
  };

  React.useEffect(() => {
    if (onLimpiarFormulario) {
      const limpiar = () => {
        limpiarFormulario();
        onLimpiarFormulario();
      };
      
      const handleNotificacionCerrada = () => {
        limpiar();
      };
      
      if (datosFormulario.nombres && !cargando) {
        setTimeout(handleNotificacionCerrada, 100);
      }
    }
  }, [onLimpiarFormulario, datosFormulario.nombres, cargando]);

  const manejarCambio = (campo: keyof ModeloCliente) => (
    evento: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<{ value: unknown }>
  ) => {
    const valor = evento.target.value as string;
    setDatosFormulario(prev => ({ ...prev, [campo]: valor }));
    
    // Limpiar error del campo
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
  };

  const validarFormulario = (): boolean => {
    const nuevosErrores: Partial<ModeloCliente> = {};

    if (!datosFormulario.nombres.trim()) {
      nuevosErrores.nombres = MESSAGES.ERROR.REQUIRED_FIELD;
    }
    if (!datosFormulario.apellidos.trim()) {
      nuevosErrores.apellidos = MESSAGES.ERROR.REQUIRED_FIELD;
    }
    if (!datosFormulario.tipoDocumento) {
      nuevosErrores.tipoDocumento = MESSAGES.ERROR.REQUIRED_FIELD;
    }
    if (!datosFormulario.numeroDocumento.trim()) {
      nuevosErrores.numeroDocumento = MESSAGES.ERROR.REQUIRED_FIELD;
    }
    if (!datosFormulario.direccion.trim()) {
      nuevosErrores.direccion = MESSAGES.ERROR.REQUIRED_FIELD;
    }
    if (!datosFormulario.celular.trim()) {
      nuevosErrores.celular = MESSAGES.ERROR.REQUIRED_FIELD;
    }

    if (datosFormulario.correoElectronico && !/\S+@\S+\.\S+/.test(datosFormulario.correoElectronico)) {
      nuevosErrores.correoElectronico = MESSAGES.ERROR.INVALID_EMAIL;
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (evento: React.FormEvent) => {
    evento.preventDefault();
    
    if (validarFormulario()) {
      onSubmit(datosFormulario);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={manejarEnvio}
      sx={{
        maxWidth: 800,
        mx: 'auto',
        p: 3,
        backgroundColor: '#ffffff',
        borderRadius: 2,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{
          textAlign: 'center',
          color: '#333',
          fontWeight: 'bold',
          mb: 4,
        }}
      >
        Registrar Cliente
      </Typography>

      <Grid container spacing={3}>
        {/* Nombres */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Nombres *"
            value={datosFormulario.nombres}
            onChange={manejarCambio('nombres')}
            error={!!errores.nombres}
            helperText={errores.nombres}
            required
          />
        </Grid>

        {/* Apellidos */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Apellidos *"
            value={datosFormulario.apellidos}
            onChange={manejarCambio('apellidos')}
            error={!!errores.apellidos}
            helperText={errores.apellidos}
            required
          />
        </Grid>

        {/* Tipo de Documento */}
        <Grid item xs={12} md={6}>
          <FormControl fullWidth error={!!errores.tipoDocumento} required>
            <InputLabel>Tipo de Documento *</InputLabel>
            <Select
              value={datosFormulario.tipoDocumento}
              label="Tipo de Documento *"
              onChange={(event) => {
                manejarCambio('tipoDocumento')({
                  target: {
                    value: event.target.value,
                    name: 'tipoDocumento'
                  }
                } as React.ChangeEvent<HTMLInputElement>);
              }}
            >
              <MenuItem value="">
                <em>Seleccionar...</em>
              </MenuItem>
              {TIPOS_DOCUMENTO.map((tipo) => (
                <MenuItem key={tipo.value} value={tipo.value}>
                  {tipo.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Número de Documento */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Número de Documento *"
            value={datosFormulario.numeroDocumento}
            onChange={manejarCambio('numeroDocumento')}
            error={!!errores.numeroDocumento}
            helperText={errores.numeroDocumento}
            required
          />
        </Grid>

        {/* Dirección */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Dirección *"
            value={datosFormulario.direccion}
            onChange={manejarCambio('direccion')}
            error={!!errores.direccion}
            helperText={errores.direccion}
            required
          />
        </Grid>

        {/* Correo Electrónico */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Correo Electrónico"
            type="email"
            value={datosFormulario.correoElectronico}
            onChange={manejarCambio('correoElectronico')}
            error={!!errores.correoElectronico}
            helperText={errores.correoElectronico}
          />
        </Grid>

        {/* Celular */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Celular *"
            value={datosFormulario.celular}
            onChange={manejarCambio('celular')}
            error={!!errores.celular}
            helperText={errores.celular}
            required
          />
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={cargando}
          sx={{
            backgroundColor: '#1976d2',
            color: '#ffffff',
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: '#1565c0',
            },
          }}
        >
          {cargando ? 'REGISTRANDO...' : 'REGISTRAR'}
        </Button>
      </Box>
    </Box>
  );
}; 