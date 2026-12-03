import { Injectable, computed, signal } from '@angular/core';
import { Plato } from './menu-api';

export interface ItemPedido {
  plato: Plato;
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class Carrito {
  items = signal<ItemPedido[]>([]);

  total = computed(() =>
    this.items().reduce((s, i) => s + i.plato.precio * i.cantidad, 0));
  cantidad = computed(() =>
    this.items().reduce((s, i) => s + i.cantidad, 0));

  agregar(p: Plato) {
    this.items.update(lista => {
      const existe = lista.find(i => i.plato.id === p.id);
      return existe
        ? lista.map(i => i.plato.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i)
        : [...lista, { plato: p, cantidad: 1 }];
    });
  }

  quitar(id: number) {
    this.items.update(lista =>
      lista
        .map(i => i.plato.id === id ? { ...i, cantidad: i.cantidad - 1 } : i)
        .filter(i => i.cantidad > 0));
  }

  eliminar(id: number) {
    this.items.update(lista => lista.filter(i => i.plato.id !== id));
  }

  vaciar() {
    this.items.set([]);
  }
}