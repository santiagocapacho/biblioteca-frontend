import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Multa } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class MultaService {
  constructor(private api: ApiService) {}

  getAllMultas(): Promise<Multa[]> {
    return this.api.get<Multa[]>('/multas');
  }
}