// src/app/components/login/login.component.ts

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // ← ASEGÚRATE DE IMPORTAR ROUTER
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router // ← INYECTA ROUTER AQUÍ
  ) {}

  async onSubmit() {
    this.loading = true;
    this.error = '';

    try {
      await this.authService.login(this.username, this.password);
      this.router.navigate(['/libros']);
    } catch (err: any) {
      this.error = err.response?.data?.detail || 'Error al iniciar sesión';
    } finally {
      this.loading = false;
    }
  }

  irARegistro() {
    this.router.navigate(['/registro']); // ← MÉTODO NUEVO
  }
}