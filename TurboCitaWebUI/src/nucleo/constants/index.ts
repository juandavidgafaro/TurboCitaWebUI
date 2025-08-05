import type { SelectOption } from '../types';

// Opciones para tipo de documento
export const TIPOS_DOCUMENTO: SelectOption[] = [
  { value: 'CC', label: 'Cédula de Ciudadanía' },
  { value: 'CE', label: 'Cédula de Extranjería' },
];

// Opciones para tipo de vehículo
export const TIPOS_VEHICULO: SelectOption[] = [
  { value: 'AUTO', label: 'Automóvil' },
  { value: 'MOTO', label: 'Motocicleta' },
  { value: 'CAMION', label: 'Camión' },
  { value: 'BUS', label: 'Autobús' },
  { value: 'CAMIONETA', label: 'Camioneta' },
];

// Mensajes del sistema
export const MESSAGES = {
  SUCCESS: {
    CLIENTE_REGISTRADO: 'El cliente se ha registrado.',
    VEHICULO_REGISTRADO: 'El vehículo se ha registrado.',
  },
  ERROR: {
    REQUIRED_FIELD: 'Este campo es obligatorio.',
    INVALID_EMAIL: 'Correo electrónico inválido.',
    INVALID_PHONE: 'Número de teléfono inválido.',
    GENERAL_ERROR: 'Ha ocurrido un error. Por favor intente nuevamente.',
  },
}; 