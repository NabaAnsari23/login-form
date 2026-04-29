import { Routes } from '@angular/router';
import { Login } from '../components/login/login';
import { Dashboard } from '../components/dashboard/dashboard';
import { BindingExampleComponent } from '../components/binding-example/binding-example/binding-example';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path:'binding', component: BindingExampleComponent }

  
];
