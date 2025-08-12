import React, { useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import { BarraLateral } from './BarraLateral';
import { Outlet } from 'react-router-dom';

interface SeccionInicioProps {
  children?: React.ReactNode;
}

export const SeccionInicio: React.FC<SeccionInicioProps> = ({ children }) => {
  const [BarraLateralAbierta, setBarraLateralAbierta] = useState(true);

  const manejadorBarraLateral = () => {
    setBarraLateralAbierta(!BarraLateralAbierta);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <BarraLateral abierto={BarraLateralAbierta} onAlternar={manejadorBarraLateral} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: '#ffffff',
          minHeight: '100vh',
          p: 3,
        }}
      >
        {children ? children : <Outlet />}
      </Box>
    </Box>
  );
}; 