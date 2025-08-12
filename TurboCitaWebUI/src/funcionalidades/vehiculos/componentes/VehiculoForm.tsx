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
import type { SelectChangeEvent } from '@mui/material';
import type { ModeloVehiculo } from '../../../nucleo/modelos/ModeloVehiculo';
import { MENSAJES } from '../../../nucleo/constantes/MensajesCons';
import { TIPOS_VEHICULO } from '../../../nucleo/tipos/vehiculo.tipo';

interface PropsFormularioVehiculo {
  onSubmit: (data: ModeloVehiculo) => void;
  cargando?: boolean;
}

const datosIniciales: ModeloVehiculo = {
  clienteId: 0,
  tipoVehiculo: '',
  placa: '',
};

export const VehiculoForm: React.FC<PropsFormularioVehiculo> = ({ onSubmit, cargando = false }) => {
  const [datosFormulario, setDatosFormulario] = useState<ModeloVehiculo>(datosIniciales);
  const [errores, setErrores] = useState<Partial<ModeloVehiculo>>({});

  const manejarCambioSelectores = (campo: keyof ModeloVehiculo) => (
    evento: SelectChangeEvent
  ) => {
    const valor = evento.target.value as string;
    setDatosFormulario(prev => ({ ...prev, [campo]: valor }));
    
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
  };

  const manejarCambioCamposEntrada = (campo: keyof ModeloVehiculo) => (
    evento: React.ChangeEvent<HTMLInputElement>
  ) => {
    const valor = evento.target.value;
    setDatosFormulario(prev => ({ ...prev, [campo]: valor }));
    
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
  };

  const validarFormulario = (): boolean => {
    const nuevosErrores: Partial<ModeloVehiculo> = {};

    if (!datosFormulario.tipoVehiculo) {
      nuevosErrores.tipoVehiculo = MENSAJES.ERROR.CAMPO_REQUERIDO;
    }
    if (!datosFormulario.placa.trim()) {
      nuevosErrores.placa = MENSAJES.ERROR.CAMPO_REQUERIDO;
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (evento: React.FormEvent) => {
    evento.preventDefault();
    
    if (validarFormulario()) {
      onSubmit(datosFormulario);
      setDatosFormulario(datosIniciales);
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
        Registrar Vehículo Cliente
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth error={!!errores.tipoVehiculo} required>
            <InputLabel>Tipo de Vehículo</InputLabel>
            <Select
              value={datosFormulario.tipoVehiculo}
              label="Tipo de Vehículo *"
              onChange={manejarCambioSelectores('tipoVehiculo')}
            >
              <MenuItem value="">
                <em>Seleccionar.....</em>
              </MenuItem>
              {TIPOS_VEHICULO.map((tipo) => (
                <MenuItem key={tipo.valor} value={tipo.valor}>
                  {tipo.etiqueta}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Placa"
            value={datosFormulario.placa}
            onChange={manejarCambioCamposEntrada('placa')}
            error={!!errores.placa}
            helperText={errores.placa}
            required
          />
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Button
          type="submit"
          variant="outlined"
          size="large"
          disabled={cargando}
          sx={{
            borderColor: '#1976d2',
            color: '#1976d2',
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 'bold',
            '&:hover': {
              borderColor: '#1565c0',
              backgroundColor: 'rgba(25, 118, 210, 0.04)',
            },
          }}
        >
          {cargando ? 'REGISTRANDO...' : 'REGISTRAR'}
        </Button>
      </Box>
    </Box>
  );
}; 