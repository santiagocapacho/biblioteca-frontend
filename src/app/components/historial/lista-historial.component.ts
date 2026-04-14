// src/app/components/historial/lista-historial.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HistorialService } from '../../services/historial.service';
import { AuthService } from '../../services/auth.service';
import { Historial } from '../../models/interfaces';

@Component({
  selector: 'app-lista-historial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-historial.component.html'
})
export class ListaHistorialComponent implements OnInit {
  historial: Historial[] = [];
  loading: boolean = false;
  username: string = '';

  constructor(
    private historialService: HistorialService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    this.cargarHistorial();
  }

  async cargarHistorial() {
    this.loading = true;
    try {
      // Asumimos que el backend devuelve el historial global o del usuario
      this.historial = await this.historialService.getAllHistorial();
    } catch (error) {
      console.error('Error cargando historial:', error);
    } finally {
      this.loading = false;
    }
  }

  volver() {
    this.router.navigate(['/libros']);
  }
}