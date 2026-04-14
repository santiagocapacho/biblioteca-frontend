// src/app/components/multas/lista-multas.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MultaService } from '../../services/multa.service';
import { AuthService } from '../../services/auth.service';
import { Multa } from '../../models/interfaces';

@Component({
  selector: 'app-lista-multas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-multas.component.html'
})
export class ListaMultasComponent implements OnInit {
  multas: Multa[] = [];
  loading: boolean = false;
  username: string = '';

  constructor(
    private multaService: MultaService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    this.cargarMultas();
  }

  async cargarMultas() {
    this.loading = true;
    try {
      // Asumimos que el backend devuelve todas las multas del usuario autenticado
      this.multas = await this.multaService.getAllMultas();
    } catch (error) {
      console.error('Error cargando multas:', error);
    } finally {
      this.loading = false;
    }
  }

  volver() {
    this.router.navigate(['/libros']);
  }
}