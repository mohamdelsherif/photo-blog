import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:id',
    renderMode: RenderMode.Client, // هذا السطر يخبر Angular ألا تحاول رندر هذه الصفحة أثناء الـ Build
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
