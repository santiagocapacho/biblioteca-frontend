// src/app/services/historial.service.ts

import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Historial } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  constructor(private api: ApiService) {}

  getAllHistorial(): Promise<Historial[]> {
    return this.api.get<Historial[]>('/historial');
  }
}