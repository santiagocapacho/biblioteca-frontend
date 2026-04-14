// src/app/components/prestamos/lista-prestamos/lista-prestamos.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PrestamoService } from '../../../services/prestamo.service';
import { AuthService } from '../../../services/auth.service';
import { Prestamo } from '../../../models/interfaces';

@Component({
  selector: 'app-lista-prestamos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-prestamos.component.html'
})
export class ListaPrestamosComponent implements OnInit {
  prestamos: Prestamo[] = [];
  loading: boolean = false;
  username: string = '';

  constructor(
    private prestamoService: PrestamoService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    this.cargarPrestamos();
  }

  async cargarPrestamos() {
    this.loading = true;
    try {
      // Aquí asumimos que el backend devuelve todos los préstamos del usuario autenticado
      // Si tu backend requiere filtrar por usuario, ajustaremos después
      this.prestamos = await this.prestamoService.getAllPrestamos();
    } catch (error) {
      console.error('Error cargando préstamos:', error);
    } finally {
      this.loading = false;
    }
  }

  volver() {
    this.router.navigate(['/libros']);
  }

  irADevolucion(idPrestamo: number) {
    this.router.navigate(['/prestamos/devolucion', idPrestamo]);
  }
}