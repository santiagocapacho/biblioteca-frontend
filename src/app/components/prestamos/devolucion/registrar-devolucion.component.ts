// src/app/components/prestamos/devolucion/registrar-devolucion.component.ts

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DevolucionService } from '../../../services/devolucion.service';
import { PrestamoService } from '../../../services/prestamo.service';
import { AuthService } from '../../../services/auth.service';
import { Devolucion, Prestamo } from '../../../models/interfaces';

@Component({
  selector: 'app-registrar-devolucion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-devolucion.component.html'
})
export class RegistrarDevolucionComponent implements OnInit {
  prestamo: Prestamo | null = null;
  devolucion: Devolucion = {
    id_prestamo: 0,
    fecha_devolucion_real: '',
    estado: 'completado'
  };
  error: string = '';
  success: string = '';
  loading: boolean = false;
  username: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private devolucionService: DevolucionService,
    private prestamoService: PrestamoService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername() || '';
    const idPrestamo = Number(this.route.snapshot.paramMap.get('id'));
    if (idPrestamo) {
      this.cargarPrestamo(idPrestamo);
      this.devolucion.id_prestamo = idPrestamo;
    } else {
      this.error = 'ID de préstamo no válido';
    }
  }

  async cargarPrestamo(id: number) {
    try {
      // Aquí asumimos que puedes obtener un préstamo por ID
      // Si tu backend no tiene este endpoint, usaremos un mock temporal
      const todosLosPrestamos = await this.prestamoService.getAllPrestamos();
      this.prestamo = todosLosPrestamos.find(p => p.id_prestamo === id) || null;
      
      if (!this.prestamo) {
        this.error = 'Préstamo no encontrado';
      }
    } catch (error) {
      console.error('Error cargando préstamo:', error);
      this.error = 'Error al cargar información del préstamo';
    }
  }

  async onSubmit() {
    this.loading = true;
    this.error = '';
    this.success = '';

    try {
      await this.devolucionService.createDevolucion(this.devolucion);
      this.success = 'Devolución registrada exitosamente';
      
      setTimeout(() => this.router.navigate(['/prestamos/lista']), 2000);
    } catch (err: any) {
      this.error = err.response?.data?.detail || 'Error al registrar devolución';
    } finally {
      this.loading = false;
    }
  }

  volver() {
    this.router.navigate(['/prestamos/lista']);
  }
}