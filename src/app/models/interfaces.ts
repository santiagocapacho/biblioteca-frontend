// src/app/models/interfaces.ts

export interface Libro {
  id_libro?: number;
  titulo: string;
  autor: string;
  categoria: string;
  editorial: string;
  fecha_publicacion: string;
  cantidad_disponible: number;
  cantidad_total: number;
}

export interface Prestamo {
  id_prestamo?: number;
  id_libro: number;
  fecha_prestamo: string;
  fecha_devolucion_estimada: string;
  estado: string;
}

export interface Devolucion {
  id_devoluciones?: number;
  id_prestamo: number;
  fecha_devolucion_real: string;
  estado: string;
}

export interface Multa {
  id_multa?: number;
  id_devolucion: number;
  dias_retraso: number;
  monto: number;
  estado: string;
}

export interface Historial {
  id_historial?: number;
  id_libro: number;
  fecha: string;
  accion: string;
}

export interface Usuario {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}