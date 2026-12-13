import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient) {}

  login(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('token', response.token);
          }
        })
      );
  }

  logout() {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  getToken(): string | null {
    return typeof localStorage !== 'undefined'
      ? localStorage.getItem('token')
      : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
