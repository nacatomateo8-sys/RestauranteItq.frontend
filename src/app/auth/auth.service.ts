import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginRespuesta { token: string; }
interface Payload { name?: string; role?: string; exp?: number; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private clave = 'token';

  // Con SSR no existe localStorage en el servidor
  private leer(): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(this.clave);
  }

  token = signal<string | null>(this.leer());
  private payload = computed(() => this.decodificar(this.token()));

  rol = computed(() => this.payload()?.role ?? null);
  nombre = computed(() => this.payload()?.name ?? '');
  estaAutenticado = computed(() => {
    const exp = this.payload()?.exp;
    return !!exp && exp * 1000 > Date.now();   // token no vencido
  });

  login(correo: string, password: string): Observable<LoginRespuesta> {
    return this.http
      .post<LoginRespuesta>(`${environment.apiUrl}/auth/login`, { correo, password })
      .pipe(tap(r => {
        localStorage.setItem(this.clave, r.token);
        this.token.set(r.token);
      }));
  }

  logout() {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(this.clave);
    this.token.set(null);
  }

  private decodificar(token: string | null): Payload | null {
    if (!token) return null;
    try {
      const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(
        atob(b64).split('').map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''));
      return JSON.parse(json);
    } catch { return null; }
  }
}