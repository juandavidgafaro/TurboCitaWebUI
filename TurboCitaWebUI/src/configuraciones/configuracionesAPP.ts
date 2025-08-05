// Configuración de la aplicación
export const APP_CONFIG = {
    name: 'TurboCita',
    version: '1.0.0',
    apiBaseUrl: import.meta.env.VITE_API_TURBOCITA_API_URL || '',
    datosCabeceraSolicitud: import.meta.env.VITE_API_FUENTE_API_URL || ''
};