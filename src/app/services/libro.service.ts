// src/app/services/libro.service.ts

import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Libro } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  constructor(private api: ApiService) {}

  getAllLibros(): Promise<Libro[]> {
    return this.api.get<Libro[]>('/libros');
  }

  createLibro(libro: Libro): Promise<Libro> {
    return this.api.post<Libro>('/libros', libro);
  }
}