import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MenuApi, Plato } from '../services/menu-api';

@Component({
  selector: 'app-carta-p',
  imports: [CurrencyPipe, RouterLink],
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);

  platos = toSignal(this.api.platos(), { initialValue: [] as Plato[] });
}