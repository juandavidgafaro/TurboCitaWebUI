import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
} from '@mui/material';
import { CheckCircle as IconoVerificar } from '@mui/icons-material';

interface PropsNotificacion {
  abierto: boolean;
  mensaje: string;
  titulo: string;
  onCerrar: () => void;
}

export const Notificaion: React.FC<PropsNotificacion> = ({
  abierto,
  mensaje,
  titulo,
  onCerrar,
}) => {
  if (!abierto) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 9999,
        minWidth: 300,
      }}
    >
      <Alert
        severity="success"
        icon={<IconoVerificar />}
        onClose={onCerrar}
        sx={{
          backgroundColor: '#f1f8e9',
          border: '2px solid #4caf50',
          borderRadius: 2,
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <AlertTitle sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
          {titulo}
        </AlertTitle>
        {mensaje}
      </Alert>
    </Box>
  );
}; 