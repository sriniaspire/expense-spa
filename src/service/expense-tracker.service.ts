import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExpenseRecord } from '../model/expense-record.model';
import { environment } from '../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ExpenseTrackerService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) {}

    getRecords(): Observable<ExpenseRecord[]> {
        return this.http.get<ExpenseRecord[]>(this.apiUrl);
    }

    addRecord(record: ExpenseRecord): Observable<ExpenseRecord> {
        return this.http.post<ExpenseRecord>(this.apiUrl, record);
    }

    updateRecord(id: string, updatedRecord: ExpenseRecord): Observable<ExpenseRecord> {
        return this.http.put<ExpenseRecord>(`${this.apiUrl}/${id}`, updatedRecord);
    }

    deleteRecord(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}