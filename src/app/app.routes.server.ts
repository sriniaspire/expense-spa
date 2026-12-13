import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'login',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'add-expense',
    renderMode: RenderMode.Server
  },
  {
    path: 'view-expense',
    renderMode: RenderMode.Server
  },
  {
    path: 'logout',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
