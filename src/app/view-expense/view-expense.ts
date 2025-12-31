import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseTrackerService } from '../../service/expense-tracker.service';
import { ExpenseRecord } from '../../model/expense-record.model';

@Component({
  selector: 'app-view-expense',
  imports: [CommonModule],
  templateUrl: './view-expense.html',
  styleUrl: './view-expense.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ViewExpense implements OnInit {

  expensesRecords: ExpenseRecord[] = [];

  constructor(private expenseService: ExpenseTrackerService) {}

  ngOnInit() {
    this.loadExpenses();
  }
  addExpense() {
    // Navigate to add-expense route
    window.location.href = '/add-expense';
  }
  loadExpenses() {
    this.expenseService.getRecords().subscribe({
      next: (records) => {
        this.expensesRecords = records;
      },
      error: (error) => {
        console.error('Error fetching records:', error);
      }
    });
  }  
}
