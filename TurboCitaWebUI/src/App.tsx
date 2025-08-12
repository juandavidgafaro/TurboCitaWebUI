import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { RegistroClientePg } from './funcionalidades/clientes/paginas/RegistroClientePg';
import { RegistroVehiculoPg } from './funcionalidades/vehiculos/paginas/RegistroVehiculoPg';
import ConsultarClientePg from './funcionalidades/clientes/paginas/ConsultarClientePg';
import GestionCitasPg from './funcionalidades/citas/paginas/GestionCitasPg';
import GestionClientePg from './funcionalidades/clientes/paginas/GestionClientePg';
import { SeccionInicio } from './compartido/componentes/Secciones/Inicio';
import { EliminarClientePg } from './funcionalidades/clientes/paginas/EliminarClientePg';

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
          <Route path="/" element={<SeccionInicio />} />
          <Route path="/clientes/" element={<GestionClientePg />} />
          <Route path="/clientes/registro" element={<RegistroClientePg />} />
          <Route path="/clientes/consultar" element={<ConsultarClientePg fuente="clientes"/>} />
          <Route path="/clientes/eliminar" element={<EliminarClientePg />} />
          <Route path="/vehiculos/consultar-cliente" element={<ConsultarClientePg fuente="vehiculos"/>} />
          <Route path="/vehiculos/registro/:clienteId" element={<RegistroVehiculoPg />} />
          <Route path="/citas/consultar-cliente" element={<ConsultarClientePg fuente="citas"/>} />
          <Route path="/citas/gestion" element={<GestionCitasPg />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
