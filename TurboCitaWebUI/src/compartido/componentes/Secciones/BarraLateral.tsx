import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  IconButton,
} from '@mui/material';
import {
  Person as IconoPersona,
  DirectionsCar as IconoCarro,
  Menu as IconoMenu,
  Event as IconoCita,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface PropsBarraLateral {
  abierto: boolean;
  onAlternar: () => void;
}

const elementosMenu = [
  {
    texto: 'Clientes',
    icono: <IconoPersona />,
    ruta: '/clientes',
  },
  {
    texto: 'Vehículos',
    icono: <IconoCarro />,
    ruta: '/vehiculos/consultar-cliente',
  },
    {
    texto: 'Citas',
    icono: <IconoCita />,
    ruta: '/citas/consultar-cliente',
  },
];

export const BarraLateral: React.FC<PropsBarraLateral> = () => {
  const [colapsada, setColapsada] = useState(false);
  const navegar = useNavigate();
  const ubicacion = useLocation();

  const manejarNavegacion = (ruta: string) => {
    navegar(ruta);
  };

  const anchoBarraLateral = colapsada ? 64 : 240;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: anchoBarraLateral,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: anchoBarraLateral,
          boxSizing: 'border-box',
          backgroundColor: '#e3f2fd',
          borderRight: '1px solid #e0e0e0',
          transition: 'width 0.2s',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', p: 1, justifyContent: colapsada ? 'center' : 'flex-start' }}>
        <IconButton onClick={() => setColapsada((prev) => !prev)}>
          <IconoMenu />
        </IconButton>
      </Box>
      <List>
        {elementosMenu.map((elemento) => {
          const estaActivo = ubicacion.pathname.startsWith(elemento.ruta);
          return (
            <ListItem key={elemento.texto} disablePadding sx={{ justifyContent: colapsada ? 'center' : 'flex-start' }}>
              <ListItemButton
                onClick={() => manejarNavegacion(elemento.ruta)}
                sx={{
                  backgroundColor: estaActivo ? '#bbdefb' : 'transparent',
                  borderLeft: estaActivo ? '4px solid #2196f3' : 'none',
                  '&:hover': {
                    backgroundColor: estaActivo ? '#bbdefb' : '#f5f5f5',
                  },
                  justifyContent: colapsada ? 'center' : 'flex-start',
                  px: colapsada ? 1 : 2,
                }}
              >
                <ListItemIcon
                  sx={{
                    color: estaActivo ? '#1976d2' : '#666',
                    minWidth: 0,
                    mr: colapsada ? 0 : 2,
                    justifyContent: 'center',
                  }}
                >
                  {elemento.icono}
                </ListItemIcon>
                {!colapsada && (
                  <ListItemText
                    primary={elemento.texto}
                    sx={{
                      '& .MuiListItemText-primary': {
                        color: estaActivo ? '#1976d2' : '#333',
                        fontWeight: estaActivo ? 600 : 400,
                      },
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};