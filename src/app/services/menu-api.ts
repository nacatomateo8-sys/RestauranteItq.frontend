import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Plato {
  id: number;
  nombre: string;
  descripcion?: string | null;
  precio: number;
  disponible: boolean;
  categoriaId: number;
}

@Injectable({ providedIn: 'root' })
export class MenuApi {
  private http = inject(HttpClient);
private url = 'http://localhost:5153/platos';

  platos(): Observable<Plato[]> {
    return this.http.get<Plato[]>(this.url);
  }
}