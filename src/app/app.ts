import { Component, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AddExpenseCustomEvent, Expense } from 'expense-ui/loader';
import { ExpenseTrackerService } from '../service/expense-tracker.service';

@Component({
  selector: 'app-root',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(private expenseService: ExpenseTrackerService) {}
  
  onAdded($event: AddExpenseCustomEvent<Expense>) {
    console.log('Expense added:', $event.detail);
    this.expenseService.addRecord($event.detail).subscribe({
      next: (record) => {
        console.log('Record saved successfully:', record);
      },
      error: (error) => {
        console.error('Error saving record:', error);
      }
    });
  }
  
  protected readonly title = signal('expense-spa');
}
