// src/app/components/libros/lista-libros/lista-libros.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LibroService } from '../../../services/libro.service';
import { AuthService } from '../../../services/auth.service';
import { Libro } from '../../../models/interfaces';

@Component({
  selector: 'app-lista-libros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-libros.component.html'
})
export class ListaLibrosComponent implements OnInit {
  libros: Libro[] = [];
  loading: boolean = false;
  username: string = '';

  constructor(
    private libroService: LibroService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    this.cargarLibros();
  }

  async cargarLibros() {
    this.loading = true;
    try {
      this.libros = await this.libroService.getAllLibros();
    } catch (error) {
      console.error('Error cargando libros:', error);
    } finally {
      this.loading = false;
    }
  }

  logout() {
    this.authService.logout();
  }
  irACrearPrestamo() {
    this.router.navigate(['/prestamos/crear']);
  }
  verMisPrestamos() {
    this.router.navigate(['/prestamos/lista']);
  }
  verMisMultas() {
    this.router.navigate(['/multas']);
  }  
  verHistorial() {
    this.router.navigate(['/historial']);
  }
}