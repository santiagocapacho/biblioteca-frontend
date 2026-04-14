// src/app/services/prestamo.service.ts

import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Prestamo } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class PrestamoService {
  constructor(private api: ApiService) {}

  getAllPrestamos(): Promise<Prestamo[]> {
    return this.api.get<Prestamo[]>('/prestamos');
  }

  createPrestamo(prestamo: Prestamo): Promise<Prestamo> {
    return this.api.post<Prestamo>('/prestamos', prestamo);
  }
}