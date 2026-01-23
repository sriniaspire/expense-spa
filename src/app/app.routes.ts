import { Routes } from '@angular/router';
import { AddExpense } from './add-expense/add-expense';
import { ViewExpense } from './view-expense/view-expense';
import { LoginComponent } from './auth/login/login';
import { authGuard } from './auth/auth-guard';
import { logoutGuard } from './auth/logout-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/add-expense', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'add-expense', component: AddExpense, canActivate: [authGuard] },
  { path: 'view-expense', component: ViewExpense, canActivate: [authGuard] },
  { path: 'logout', component: LoginComponent, canActivate: [logoutGuard] },
];

