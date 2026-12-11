import { Injectable, signal } from '@angular/core';
import { ContactMessage } from '../../models/product.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  readonly lastMessage = signal<ContactMessage | null>(null);

  send(message: ContactMessage): void {
    this.lastMessage.set(message);
  }
}
