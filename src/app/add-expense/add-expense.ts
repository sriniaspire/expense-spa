import { Component, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import type { AddExpenseCustomEvent, Expense } from '@sriniaspire/expense-ui/loader';
import { ExpenseTrackerService } from '../../service/expense-tracker.service';

@Component({
  selector: 'app-add-expense',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './add-expense.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './add-expense.css',
})
export class AddExpense {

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
}
