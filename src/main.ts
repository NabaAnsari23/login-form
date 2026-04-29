import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {Dashboard } from './components/dashboard/dashboard';
import { routes } from './app/app.routes';

bootstrapApplication(Dashboard, {
  providers: [provideRouter(routes)],
})
  .catch((err) => console.error(err));
