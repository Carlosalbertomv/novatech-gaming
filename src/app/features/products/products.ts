import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCategory } from '../../models/product.model';
import { ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  protected readonly productService = inject(ProductService);
  protected readonly query = signal('');
  protected readonly category = signal<ProductCategory | 'all'>('all');
  protected readonly products = this.productService.getAll();

  constructor(route: ActivatedRoute) {
    route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const selected = params.get('categoria');
      const valid = this.productService.categories.some((item) => item.id === selected);
      this.category.set(valid ? selected as ProductCategory : 'all');
    });
  }

  protected readonly filteredProducts = () => {
    const search = this.query().trim().toLocaleLowerCase('es');
    return this.products.filter((product) =>
      (this.category() === 'all' || product.category === this.category()) &&
      (!search || product.name.toLocaleLowerCase('es').includes(search)),
    );
  };
}
