import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = signal<string | null>(null);
  
  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.errorMessage.set(null);
    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('Hasła nie są zgodne.');
      return;
    }
    const success = this.authService.register(this.email, this.password);
    if (success) {
      this.router.navigate(['/']);
    } else {
      this.errorMessage.set('Nie udało się zarejestrować. Spróbuj ponownie.');
    }
  }
}
