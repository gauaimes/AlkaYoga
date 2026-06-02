import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink, 
    ButtonModule, 
    RippleModule, 
    ReactiveFormsModule, 
    InputTextModule, 
    TextareaModule, 
    ToastModule,
    SelectModule,
    TranslateModule
  ],
  providers: [MessageService],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private messageService = inject(MessageService);

  isSubmitting = signal(false);

  countries = [
    { label: 'US (+1)', value: '+1' },
    { label: 'UK (+44)', value: '+44' },
    { label: 'IN (+91)', value: '+91' },
    { label: 'AU (+61)', value: '+61' }
  ];

  contactForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    countryCode: ['+1', Validators.required],
    phone: [''],
    message: ['', Validators.required],
  });

  submitForm() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    this.http.post('/api/contact', this.contactForm.value).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Message sent successfully!' });
        this.contactForm.reset();
      },
      error: () => {
        this.isSubmitting.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to send message. Please try again later.' });
      }
    });
  }
}
