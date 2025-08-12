import React from "react";
import {
  Box,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
} from "@mui/material";

const TIPOS_DOCUMENTO = [
  { value: "CC", label: "Cédula de ciudadanía" },
  { value: "CE", label: "Cédula de extranjería" }
];

interface PropsConsultarClienteForm {
  tipoDocumento: string;
  numeroDocumento: string;
  errores: { tipoDocumento?: string; numeroDocumento?: string };
  cargando?: boolean;
  onTipoDocumentoChange: (valor: string) => void;
  onNumeroDocumentoChange: (valor: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const ConsultarClienteForm: React.FC<PropsConsultarClienteForm> = ({
  tipoDocumento,
  numeroDocumento,
  errores,
  cargando = false,
  onTipoDocumentoChange,
  onNumeroDocumentoChange,
  onSubmit,
}) => (
  <Box
    component="form"
    onSubmit={onSubmit}
    sx={{
      maxWidth: 600,
      mx: "auto",
      p: 3,
      backgroundColor: "#fff",
      borderRadius: 2,
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      mt: 6,
    }}
  >
    <Typography
      variant="h4"
      component="h1"
      gutterBottom
      sx={{
        textAlign: "center",
        color: "#333",
        fontWeight: "bold",
        mb: 4,
      }}
    >
      Consultar Cliente
    </Typography>
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <FormControl fullWidth error={!!errores.tipoDocumento} required>
          <InputLabel>Tipo de Documento</InputLabel>
          <Select
            value={tipoDocumento}
            label="Tipo de Documento"
            onChange={(e) => onTipoDocumentoChange(e.target.value as string)}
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
          {errores.tipoDocumento && (
            <Typography color="error" variant="caption">
              {errores.tipoDocumento}
            </Typography>
          )}
        </FormControl>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Número de Documento"
          value={numeroDocumento}
          onChange={(e) => onNumeroDocumentoChange(e.target.value)}
          error={!!errores.numeroDocumento}
          helperText={errores.numeroDocumento}
          required
        />
      </Grid>
    </Grid>
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={cargando}
        sx={{
          backgroundColor: "#1976d2",
          color: "#fff",
          px: 4,
          py: 1.5,
          fontSize: "1.1rem",
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: "#1565c0",
          },
        }}
      >
        {cargando ? "Consultando..." : "Consultar"}
      </Button>
    </Box>
  </Box>
);