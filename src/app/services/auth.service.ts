// src/app/services/auth.service.ts

import { Injectable } from '@angular/core';
import axios from 'axios';
import { Router } from '@angular/router';
import { LoginResponse, Usuario } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://api-sistema-biblioteca.onrender.com'; // ← URL PÚBLICA DE RENDER
  constructor(private router: Router) {}

  async login(username: string, password: string): Promise<LoginResponse> {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    const response = await axios.post<LoginResponse>(
      `${this.apiUrl}/login`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );

    localStorage.setItem('token', response.data.access_token);
    localStorage.setItem('username', username);
    
    return response.data;
  }

  async registro(usuario: Usuario): Promise<any> {
    const response = await axios.post(`${this.apiUrl}/registro`, usuario);
    return response.data;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}