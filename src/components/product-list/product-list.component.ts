import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  private category$ = this.route.paramMap.pipe(map(params => params.get('category')));
  category = toSignal(this.category$, { initialValue: '' });

  products = computed(() => {
    const category = this.category();
    if (category) {
      return this.productService.getProductsByCategory(category);
    }
    return [];
  });
  
  notification = signal<{message: string, productId: number} | null>(null);

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.notification.set({message: 'Dodano do koszyka!', productId: product.id});
    setTimeout(() => this.notification.set(null), 2000);
  }
}
