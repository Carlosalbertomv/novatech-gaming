import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { ContactMessage } from '../../models/product.model';

@Component({
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  protected readonly sent = signal(false);

  protected sendMessage(form: NgForm): void {
    if (form.invalid) return;
    this.contactService.send(form.value as ContactMessage);
    this.sent.set(true);
    form.resetForm();
  }
}
