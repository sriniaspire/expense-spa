import { Component, effect, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from './auth/auth';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('expense-spa');
  protected isLoggedIn = signal(false);
  private authService = inject(AuthService);

  constructor() {
    effect(() => {
      this.isLoggedIn.set(this.authService.isLoggedIn());
    });
  }
}
