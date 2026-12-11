import { computed, Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../../models/product.model';

const STORAGE_KEY = 'novatech-cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsState = signal<CartItem[]>(this.readCart());
  readonly items = this.itemsState.asReadonly();
  readonly itemCount = computed(() => this.itemsState().reduce((total, item) => total + item.quantity, 0));
  readonly total = computed(() => this.itemsState().reduce((total, item) => total + item.product.price * item.quantity, 0));

  add(product: Product, quantity = 1): void {
    const items = this.itemsState();
    const existing = items.find((item) => item.product.id === product.id);
    this.update(
      existing
        ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...items, { product, quantity }],
    );
  }

  setQuantity(productId: string, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }
    this.update(this.itemsState().map((item) => item.product.id === productId ? { ...item, quantity } : item));
  }

  remove(productId: string): void {
    this.update(this.itemsState().filter((item) => item.product.id !== productId));
  }

  clear(): void {
    this.update([]);
  }

  private update(items: CartItem[]): void {
    this.itemsState.set(items);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private readCart(): CartItem[] {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    try {
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((item): item is CartItem =>
        typeof item?.product?.id === 'string' &&
        typeof item?.product?.price === 'number' &&
        Number.isInteger(item?.quantity) &&
        item.quantity > 0,
      );
    } catch (error) {
      console.error('No se pudo recuperar el carrito guardado.', error);
      return [];
    }
  }
}
