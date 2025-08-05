import React from 'react';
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
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface PropsSidebar {
  abierto: boolean;
  onAlternar: () => void;
}

const anchoSidebar = 240;

const elementosMenu = [
  {
    texto: 'Clientes',
    icono: <IconoPersona />,
    ruta: '/clientes',
  },
  {
    texto: 'Vehículos',
    icono: <IconoCarro />,
    ruta: '/vehiculos',
  },
];

export const BarraLateral: React.FC<PropsSidebar> = ({ abierto, onAlternar }) => {
  const navegar = useNavigate();
  const ubicacion = useLocation();

  const manejarNavegacion = (ruta: string) => {
    navegar(ruta);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: anchoSidebar,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: anchoSidebar,
          boxSizing: 'border-box',
          backgroundColor: '#e3f2fd',
          borderRight: '1px solid #e0e0e0',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', p: 1 }}>
        <IconButton onClick={onAlternar}>
          <IconoMenu />
        </IconButton>
      </Box>
      
      <List>
        {elementosMenu.map((elemento) => {
          const estaActivo = ubicacion.pathname.startsWith(elemento.ruta);
          return (
            <ListItem key={elemento.texto} disablePadding>
              <ListItemButton
                onClick={() => manejarNavegacion(elemento.ruta)}
                sx={{
                  backgroundColor: estaActivo ? '#bbdefb' : 'transparent',
                  borderLeft: estaActivo ? '4px solid #2196f3' : 'none',
                  '&:hover': {
                    backgroundColor: estaActivo ? '#bbdefb' : '#f5f5f5',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: estaActivo ? '#1976d2' : '#666',
                  }}
                >
                  {elemento.icono}
                </ListItemIcon>
                <ListItemText
                  primary={elemento.texto}
                  sx={{
                    '& .MuiListItemText-primary': {
                      color: estaActivo ? '#1976d2' : '#333',
                      fontWeight: estaActivo ? 600 : 400,
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
}; 