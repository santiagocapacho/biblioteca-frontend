// src/app/components/prestamos/crear-prestamo.component.ts

// src/app/components/prestamos/crear-prestamo/crear-prestamo.component.ts

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ← Nota: usamos FormsModule, no FormsModule
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PrestamoService } from '../../../services/prestamo.service'; 
import { LibroService } from '../../../services/libro.service';       
import { AuthService } from '../../../services/auth.service';         
import { Prestamo, Libro } from '../../../models/interfaces';         
@Component({
  selector: 'app-crear-prestamo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-prestamo.component.html'
})
export class CrearPrestamoComponent implements OnInit {
  libros: Libro[] = [];
  prestamo: Prestamo = {
    id_libro: 0,
    fecha_prestamo: '',
    fecha_devolucion_estimada: '',
    estado: 'activo'
  };
  error: string = '';
  success: string = '';
  loading: boolean = false;
  username: string = '';

  constructor(
    private prestamoService: PrestamoService,
    private libroService: LibroService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    this.cargarLibros();
  }

  async cargarLibros() {
    try {
      this.libros = await this.libroService.getAllLibros();
    } catch (error) {
      console.error('Error cargando libros:', error);
    }
  }

  async onSubmit() {
    this.loading = true;
    this.error = '';
    this.success = '';

    try {
      await this.prestamoService.createPrestamo(this.prestamo);
      this.success = 'Préstamo registrado exitosamente';
      
      // Reset form
      this.prestamo = {
        id_libro: 0,
        fecha_prestamo: '',
        fecha_devolucion_estimada: '',
        estado: 'activo'
      };
    } catch (err: any) {
      this.error = err.response?.data?.detail || 'Error al crear préstamo';
    } finally {
      this.loading = false;
    }
  }

  volver() {
    this.router.navigate(['/libros']);
  }
}