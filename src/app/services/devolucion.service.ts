// src/app/services/devolucion.service.ts

import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Devolucion } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class DevolucionService {
  constructor(private api: ApiService) {}

  getAllDevoluciones(): Promise<Devolucion[]> {
    return this.api.get<Devolucion[]>('/devoluciones');
  }

  createDevolucion(devolucion: Devolucion): Promise<Devolucion> {
    return this.api.post<Devolucion>('/devoluciones', devolucion);
  }
}