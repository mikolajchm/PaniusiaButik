import { Injectable, signal, inject } from '@angular/core';
import { Order, CartItem } from '../models';
import { CartService } from './cart.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private cartService = inject(CartService);
  orders = signal<Order[]>([]);

  placeOrder(): Order | null {
    const items = this.cartService.cartItems();
    if (items.length === 0) {
      return null;
    }

    const newOrder: Order = {
      id: `BP-${Date.now()}`,
      date: new Date(),
      items: [...items],
      total: this.cartService.totalPrice(),
      status: 'Złożone'
    };

    this.orders.update(orders => [...orders, newOrder]);
    this.cartService.clearCart();
    return newOrder;
  }

  getUserOrders(): Order[] {
    return this.orders();
  }
}
