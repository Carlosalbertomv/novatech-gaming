import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  imports: [CurrencyPipe, RouterLink, ProductCard],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  protected readonly product = signal<Product | undefined>(undefined);
  protected readonly quantity = signal(1);
  protected readonly added = signal(false);

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.product.set(this.productService.getById(params.get('id')));
      this.quantity.set(1);
      this.added.set(false);
    });
  }

  protected readonly related = () => {
    const product = this.product();
    return product ? this.productService.getRelated(product) : [];
  };

  protected decreaseQuantity(): void {
    this.quantity.update((value) => Math.max(1, value - 1));
  }

  protected addToCart(product: Product): void {
    this.cart.add(product, this.quantity());
    this.added.set(true);
  }
}
