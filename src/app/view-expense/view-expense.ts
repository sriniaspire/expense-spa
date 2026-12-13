import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ExpenseTrackerService } from '../../service/expense-tracker.service';
import { ExpenseRecord } from '../../model/expense-record.model';
import { Observable, tap } from 'rxjs';

@Component({
  selector: 'app-view-expense',
  imports: [CommonModule],
  templateUrl: './view-expense.html',
  styleUrl: './view-expense.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ViewExpense implements OnInit {

  expensesRecords: ExpenseRecord[] = [];
  records$!: Observable<ExpenseRecord[]>;
  loading = true;
  constructor(private expenseService: ExpenseTrackerService, private router: Router) { }

  ngOnInit() {
    this.loadExpenses();
  }
  addExpense() {
    // Navigate to add-expense route using Angular Router
    this.router.navigate(['/add-expense']);
  }
  loadExpenses() {
    this.records$ = this.expenseService.getRecords().pipe(
      tap(() => this.loading = false)
    );
  }
}
