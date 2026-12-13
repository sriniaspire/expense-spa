import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { ViewExpense } from './view-expense';

describe('ViewExpense', () => {
  let component: ViewExpense;
  let fixture: ComponentFixture<ViewExpense>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewExpense],
      providers: [provideHttpClient(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewExpense);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
