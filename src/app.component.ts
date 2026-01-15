import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './services/cart.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class AppComponent {
  cartService = inject(CartService);
  authService = inject(AuthService);
  router = inject(Router);

  navItems = [
    { label: 'Kobiety', path: '/category/Kobiety' },
    { label: 'Mężczyźni', path: '/category/Mężczyźni' },
    { label: 'Dzieci', path: '/category/Dzieci' },
    { label: 'Nowości', path: '/category/Nowości' },
    { label: 'Wyprzedaże', path: '/category/Wyprzedaże' }
  ];

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
