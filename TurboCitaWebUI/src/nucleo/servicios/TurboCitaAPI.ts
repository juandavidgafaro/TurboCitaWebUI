import { APP_CONFIG } from '../../configuraciones/configuracionesAPP';
import type { ModeloCliente } from '../modelos/ModeloCliente';
import type { ModeloVehiculo } from '../modelos/ModeloVehiculo';
import type { ModeloConsultarClientePorIdentificacion } from '../modelos/solicitudes/ModeloConsultarClientePorIdentificacion';
import type { ApiResponse } from '../tipos';

class ServicioTurboCitaAPI {
  private urlBase: string;
  private fuente: string;

  constructor() {
    this.urlBase = APP_CONFIG.apiBaseUrl;
    this.fuente = APP_CONFIG.datosCabeceraSolicitud
  }

  private async realizarPeticion<T>(
    endpoint: string,
    opciones: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.urlBase}${endpoint}`;

      const respuesta = await fetch(url, {
        headers: {
          ...opciones.headers,
        },
        ...opciones,
      });

      if (!respuesta.ok) {

        let errorMessage = 'Error en la petición';
        try {
          const errorData = await respuesta.json();
          errorMessage = errorData.message || errorMessage;
        } catch {
          errorMessage = respuesta.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const contentType = respuesta.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const datos = await respuesta.json();
        return {
          success: true,
          data: datos,
        };
      } else {
        return {
          success: true,
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }

  async registrarCliente(
    cliente: ModeloCliente, 
  ): Promise<ApiResponse<void>> {
    
    return this.realizarPeticion<void>('/Cliente', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Fuente': this.fuente,
      },
      body: JSON.stringify(cliente),
    });
  }

  async consultarClientePorIdentificacion(
    informacion: ModeloConsultarClientePorIdentificacion,
  ): Promise<ApiResponse<ModeloCliente>> {
    const params = new URLSearchParams({
      tipoDocumento: informacion.tipoDocumento,
      numeroDocumento: informacion.numeroDocumento,
    });

    return this.realizarPeticion<ModeloCliente>(
      `/Cliente/ConsultarClientePorIdentificacion?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          'Fuente': this.fuente,
        }
      });
  }

  async eliminarCliente(
      clienteId: number,
    ): Promise<ApiResponse<void>> {

      return this.realizarPeticion<void>(
        `/Cliente/${clienteId}/Eliminar`,
        {
          method: 'DELETE',
          headers: {
            'Fuente': this.fuente,
          }
        });
    }


  // async obtenerClientes(): Promise<ApiResponse<Cliente[]>> {
  //   return this.realizarPeticion<Cliente[]>('/clientes');
  // }

  // async buscarCliente(tipoDocumento: string, numeroDocumento: string): Promise<ApiResponse<Cliente>> {
  //   return this.realizarPeticion<Cliente>(`/clientes/buscar?tipoDocumento=${tipoDocumento}&numeroDocumento=${numeroDocumento}`);
  // }

  //Servicios para Vehículos
  async registrarVehiculo(vehiculo: ModeloVehiculo): Promise<ApiResponse<void>> {

    return this.realizarPeticion<void>('/Vehiculo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Fuente': this.fuente,
      },
      body: JSON.stringify(vehiculo),
    });
  }

  // async obtenerVehiculos(): Promise<ApiResponse<Vehiculo[]>> {
  //   return this.realizarPeticion<Vehiculo[]>('/vehiculos');
  // }

  // async buscarVehiculo(tipoDocumento: string, numeroDocumento: string): Promise<ApiResponse<Vehiculo[]>> {
  //   return this.realizarPeticion<Vehiculo[]>(`/vehiculos/buscar?tipoDocumento=${tipoDocumento}&numeroDocumento=${numeroDocumento}`);
  // } 
}

export const servicioTurboCitaAPI = new ServicioTurboCitaAPI(); 