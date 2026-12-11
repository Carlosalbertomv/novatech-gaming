import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  protected readonly cart = inject(CartService);
  protected readonly completed = signal(false);
  protected readonly customerName = signal('');

  protected confirmOrder(form: NgForm): void {
    if (form.invalid || !this.cart.items().length) return;
    this.customerName.set(form.value.name);
    this.completed.set(true);
    this.cart.clear();
    form.resetForm();
  }
}
