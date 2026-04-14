// src/app/guards/auth.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = localStorage.getItem('token');
  console.log('🔐 GUARD CHECK - Token found:', !!token); // ← ESTE LOG ES CLAVE

  if (authService.isAuthenticated()) {
    console.log('✅ GUARD ALLOWED - User is authenticated');
    return true;
  } else {
    console.log('❌ GUARD BLOCKED - Redirecting to login');
    router.navigate(['/login']);
    return false;
  }
};