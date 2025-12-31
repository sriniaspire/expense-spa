import { Routes } from '@angular/router';
import { AddExpense } from './add-expense/add-expense';
import { ViewExpense } from './view-expense/view-expense';

export const routes: Routes = [
  { path: 'add-expense', component: AddExpense },
  { path: 'view-expense', component: ViewExpense },
  { path: '', redirectTo: '/add-expense', pathMatch: 'full' }
];
