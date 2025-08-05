// Tipos para opciones de select
export interface SelectOption {
  value: string;
  label: string;
}

// Tipos para respuestas de API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Tipos para notificaciones
export interface NotificationState {
  open: boolean;
  title: string;
  message: string;
  severity?: 'success' | 'error' | 'warning' | 'info';
} 