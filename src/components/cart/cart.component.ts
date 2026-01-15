import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './cart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  authService = inject(AuthService);
  router = inject(Router);

  checkoutMessage = signal<string | null>(null);

  updateQuantity(id: number, event: Event) {
    const quantity = parseInt((event.target as HTMLInputElement).value, 10);
    if (!isNaN(quantity)) {
      this.cartService.updateQuantity(id, quantity);
    }
  }

  removeFromCart(id: number) {
    this.cartService.removeFromCart(id);
  }

  checkout() {
    if(!this.authService.isLoggedIn()){
        this.router.navigate(['/login']);
        return;
    }
    const order = this.orderService.placeOrder();
    if(order) {
        this.checkoutMessage.set(`Dziękujemy za zamówienie! Numer Twojego zamówienia: ${order.id}`);
        setTimeout(() => {
            this.checkoutMessage.set(null);
            this.router.navigate(['/orders']);
        }, 4000);
    } else {
        this.checkoutMessage.set('Twój koszyk jest pusty.');
         setTimeout(() => this.checkoutMessage.set(null), 3000);
    }
  }
}
