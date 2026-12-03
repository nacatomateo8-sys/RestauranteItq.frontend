import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  template: `
    <main class="login">
      <form class="tarjeta" (ngSubmit)="entrar()">
        <h1>Iniciar sesión</h1>

        <label>Correo
          <input type="email" name="correo" [(ngModel)]="correo" required />
        </label>
        <label>Contraseña
          <input type="password" name="password" [(ngModel)]="password" required />
        </label>

        @if (error()) { <p class="error">{{ error() }}</p> }

        <button type="submit" [disabled]="cargando()">
          {{ cargando() ? 'Entrando…' : 'Entrar' }}
        </button>
        <a routerLink="/" class="volver">← Volver al inicio</a>
      </form>
    </main>
  `,
  styles: `
    .login { min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 1.5rem; background: linear-gradient(135deg, #fff7ed, #fed7aa);
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; }
    .tarjeta { width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 1rem;
      padding: 2rem; background: #fff; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,.12); }
    h1 { margin: 0; color: #7c2d12; text-align: center; }
    label { display: flex; flex-direction: column; gap: .35rem; font-weight: 600; color: #374151; }
    input { padding: .6rem .75rem; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
    input:focus { outline: 2px solid #f97316; border-color: transparent; }
    button { padding: .7rem; background: #f97316; color: #fff; font-weight: 600; font-size: 1rem;
      border: 0; border-radius: 999px; cursor: pointer; }
    button:hover:not(:disabled) { background: #c2410c; }
    button:disabled { opacity: .6; cursor: default; }
    .error { margin: 0; color: #b91c1c; text-align: center; }
    .volver { text-align: center; color: #c2410c; text-decoration: none; }
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  correo = '';
  password = '';
  cargando = signal(false);
  error = signal('');

  entrar() {
    this.cargando.set(true);
    this.error.set('');
    this.auth.login(this.correo, this.password).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate([this.auth.rol() === 'Administrador' ? '/reporte' : '/']);
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Correo o contraseña incorrectos.');
      },
    });
  }
}
