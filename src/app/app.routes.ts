import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { ListaLibrosComponent } from './components/libros/lista-libros/lista-libros.component';
import { RegistroComponent } from './components/registro/registro.component';
import { CrearPrestamoComponent } from './components/prestamos//crear-prestamo/crear-prestamo.component';
import { ListaPrestamosComponent } from './components/prestamos/lista-prestamos/lista-prestamos.component';
import { authGuard } from './guards/auth.guard';
import { RegistrarDevolucionComponent } from './components/prestamos/devolucion/registrar-devolucion.component';
import { ListaMultasComponent } from './components/multas/lista-multas.component';
import { ListaHistorialComponent } from './components/historial/lista-historial.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { 
    path: 'libros', 
    component: ListaLibrosComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'prestamos/crear', 
    component: CrearPrestamoComponent,
    canActivate: [authGuard] 
  },
  { 
    path: 'prestamos/lista', 
    component: ListaPrestamosComponent,
    canActivate: [authGuard] 
  },
  { 
    path: 'prestamos/devolucion/:id', 
    component: RegistrarDevolucionComponent,
    canActivate: [authGuard] 
  },  
  { 
  path: 'multas', 
    component: ListaMultasComponent,
    canActivate: [authGuard] 
  },
  { 
    path: 'historial', 
    component: ListaHistorialComponent,
    canActivate: [authGuard] 
  },



  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];