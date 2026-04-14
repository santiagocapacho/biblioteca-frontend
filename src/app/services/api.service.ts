// src/app/services/api.service.ts

import { Injectable } from '@angular/core';
import axios, { AxiosInstance } from 'axios';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private api: AxiosInstance;
  private baseUrl = 'https://api-sistema-biblioteca.onrender.com'; // ← URL PÚBLICA DE RENDER

  constructor(private authService: AuthService) {
    this.api = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Interceptor para agregar token automáticamente
    this.api.interceptors.request.use(
      (config) => {
        const token = this.authService.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor para manejar errores de autenticación
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.authService.logout();
        }
        return Promise.reject(error);
      }
    );
  }

  get<T>(url: string): Promise<T> {
    return this.api.get<T>(url).then(res => res.data);
  }

  post<T>(url: string, data: any): Promise<T> {
    return this.api.post<T>(url, data).then(res => res.data);
  }

  put<T>(url: string, data: any): Promise<T> {
    return this.api.put<T>(url, data).then(res => res.data);
  }

  delete<T>(url: string): Promise<T> {
    return this.api.delete<T>(url).then(res => res.data);
  }
}