import { Injectable } from '@angular/core';
import { Product, ProductCategory } from '../../models/product.model';
import { PRODUCTS } from '../data/products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly categories: { id: ProductCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'Todos' },
    { id: 'pc', label: 'PC armadas' },
    { id: 'laptop', label: 'Laptops gaming' },
    { id: 'monitor', label: 'Monitores' },
    { id: 'peripheral', label: 'Periféricos' },
    { id: 'component', label: 'Componentes' },
  ];

  getAll(): Product[] {
    return PRODUCTS;
  }

  getById(id: string | null): Product | undefined {
    return PRODUCTS.find((product) => product.id === id);
  }

  getFeatured(): Product[] {
    return PRODUCTS.filter((product) => product.featured).slice(0, 4);
  }

  getRelated(product: Product): Product[] {
    return PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  }
}
