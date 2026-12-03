import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

// Uso en rutas: canActivate: [rolGuard], data: { roles: ['Administrador'] }
export const rolGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.estaAutenticado()) return router.createUrlTree(['/login']);

  const roles = (route.data['roles'] as string[] | undefined) ?? [];
  if (roles.length && !roles.includes(auth.rol() ?? '')) return router.createUrlTree(['/']);

  return true;
};