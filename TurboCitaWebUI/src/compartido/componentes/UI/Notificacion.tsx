import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
} from '@mui/material';
import { CheckCircle as IconoVerificar, Error as IconoError } from '@mui/icons-material';

interface PropsNotificacion {
  abierto: boolean;
  mensaje: string;
  titulo: string;
  tipo?: string;
  onCerrar: () => void;
}

export const Notificacion: React.FC<PropsNotificacion> = ({
  abierto,
  mensaje,
  titulo,
  tipo = 'exito',
  onCerrar,
}) => {
  if (!abierto) return null;

  const config = tipo === 'error'
    ? {
        severity: 'error' as const,
        icon: <IconoError />,
        sx: {
          backgroundColor: '#ffebee',
          border: '2px solid #f44336',
        },
        titleColor: '#c62828',
      }
    : {
        severity: 'success' as const,
        icon: <IconoVerificar />,
        sx: {
          backgroundColor: '#f1f8e9',
          border: '2px solid #4caf50',
        },
        titleColor: '#2e7d32',
      };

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
        severity={config.severity}
        icon={config.icon}
        onClose={onCerrar}
        sx={{
          ...config.sx,
          borderRadius: 2,
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <AlertTitle sx={{ fontWeight: 'bold', color: config.titleColor }}>
          {titulo}
        </AlertTitle>
        {mensaje}
      </Alert>
    </Box>
  );
};