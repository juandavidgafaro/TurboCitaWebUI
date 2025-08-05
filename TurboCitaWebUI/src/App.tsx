import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { RegistroClientePage } from './funcionalidades/clientes/paginas/RegistroClientePage';
import { RegistroVehiculoPage } from './funcionalidades/vehiculos/paginas/RegistroVehiculoPage';

// Crear tema personalizado
const tema = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/clientes" replace />} />
          <Route path="/clientes" element={<RegistroClientePage />} />
          <Route path="/vehiculos" element={<RegistroVehiculoPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
