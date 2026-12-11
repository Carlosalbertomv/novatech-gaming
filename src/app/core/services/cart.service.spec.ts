import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { PRODUCTS } from '../data/products';

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
  });

  it('combines repeated additions and calculates the item count and total', () => {
    cart.add(PRODUCTS[0]);
    cart.add(PRODUCTS[0], 2);

    expect(cart.items()).toHaveLength(1);
    expect(cart.itemCount()).toBe(3);
    expect(cart.total()).toBe(PRODUCTS[0].price * 3);
  });

  it('persists changes for the browser session and removes items at zero quantity', () => {
    cart.add(PRODUCTS[0]);
    cart.setQuantity(PRODUCTS[0].id, 0);

    expect(cart.items()).toEqual([]);
    expect(sessionStorage.getItem('novatech-cart')).toBe('[]');
  });
});
