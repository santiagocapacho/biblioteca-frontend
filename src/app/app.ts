// src/app/app.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // ← Solo importa RouterOutlet
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // ← IMPÓRTALO AQUÍ
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'biblioteca-frontend';
}