import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators } from '@angular/forms';

import { CartService } from '../../../core/services/cart.service';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    FormsModule,
    ButtonModule, 
    InputTextModule, 
    InputNumberModule,
    AutoCompleteModule,
    TextareaModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  cartService = inject(CartService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);

  contactMethods = [
    { label: 'WhatsApp', value: 'whatsapp' },
    { label: 'Phone Call', value: 'phone' },
    { label: 'Email', value: 'email' }
  ];

  filteredContactMethods: any[] = [];

  filterContactMethods(event: AutoCompleteCompleteEvent) {
    let query = event.query.toLowerCase();
    this.filteredContactMethods = this.contactMethods.filter(method => method.label.toLowerCase().includes(query));
  }

  inquiryForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    contactMethod: ['whatsapp', Validators.required],
    notes: ['']
  });

  updateQuantity(productId: number, quantity: any) {
    if (quantity !== null && quantity !== undefined) {
      this.cartService.updateQuantity(productId, Number(quantity));
    }
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  submitInquiry() {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    // Simulate sending inquiry
    console.log('Sending inquiry:', {
      user: this.inquiryForm.value,
      items: this.cartService.cartItems()
    });

    this.messageService.add({
      severity: 'success',
      summary: 'Inquiry Sent!',
      detail: 'We have received your purchase request. Our team will contact you shortly.',
      life: 5000
    });

    // Clear cart and form after a brief delay
    setTimeout(() => {
      this.cartService.clearCart();
      this.inquiryForm.reset({ contactMethod: 'whatsapp' });
    }, 2000);
  }
}
