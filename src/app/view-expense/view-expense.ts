import { Component, OnInit, AfterViewInit, ChangeDetectorRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ExpenseTrackerService } from '../../service/expense-tracker.service';
import { ExpenseRecord } from '../../model/expense-record.model';

@Component({
  selector: 'app-view-expense',
  imports: [CommonModule],
  templateUrl: './view-expense.html',
  styleUrl: './view-expense.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ViewExpense implements OnInit, AfterViewInit {

  expensesRecords: ExpenseRecord[] = [];

  constructor(private expenseService: ExpenseTrackerService, private router: Router, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.loadExpenses();
  }

  ngAfterViewInit() {
  }
  addExpense() {
    // Navigate to add-expense route using Angular Router
    this.router.navigate(['/add-expense']);
  }
  loadExpenses() {
    this.expenseService.getRecords().subscribe({
      next: (records) => {
        this.expensesRecords = records;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error fetching records:', error);
      }
    });
  }
}
