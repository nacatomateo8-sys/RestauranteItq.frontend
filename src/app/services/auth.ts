// src/app/services/auth.ts

import { Injectable, inject, signal } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { tap } from 'rxjs';

import { LoginRespuesta, Usuario } from '../models/auth';

 

@Injectable({ providedIn: 'root' })

export class Auth {

  private http = inject(HttpClient);

  private url = 'http://localhost:5153/auth';

 

  // Quién inició sesión (null = nadie). Se lee al abrir la app.

  usuario = signal<Usuario | null>(

    JSON.parse(localStorage.getItem('usuario') ?? 'null'));

 

  login(correo: string, password: string) {

    return this.http

      .post<LoginRespuesta>(this.url + '/login', { correo, password })

      .pipe(tap(r => this.guardar(r)));

  }

 

  private guardar(r: LoginRespuesta) {

    localStorage.setItem('token', r.token);

    localStorage.setItem('expira', r.expira);

    localStorage.setItem('usuario', JSON.stringify(r.usuario));

    this.usuario.set(r.usuario);

  }
    // ...continúa dentro de la clase Auth

  token() {

    return localStorage.getItem('token');

  }

 

  estaLogueado() {

    const expira = localStorage.getItem('expira');

    return !!this.token() && !!expira && new Date(expira) > new Date();

  }

 

  salir() {

    localStorage.removeItem('token');

    localStorage.removeItem('expira');

    localStorage.removeItem('usuario');

    this.usuario.set(null);

  }

}

