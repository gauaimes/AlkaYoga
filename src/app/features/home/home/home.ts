import { Component, inject, signal, OnInit } from '@angular/core';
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
import { CascadeSelectModule } from 'primeng/cascadeselect';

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
    TranslateModule,
    CascadeSelectModule
  ],
  providers: [MessageService],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private messageService = inject(MessageService);

  isSubmitting = signal(false);
  classCategories: any[] = [];

  ngOnInit() {
    this.classCategories = [
        {
            name: 'Therapeutic Yoga',
            classes: [
                { cname: 'Lower Back Pain & Sciatica', code: 'BackPain' },
                { cname: 'Neck & Shoulder Tension', code: 'NeckShoulder' },
                { cname: 'Stress & Anxiety Relief', code: 'StressAnxiety' },
                { cname: 'Arthritis & Joint Care', code: 'Arthritis' },
                { cname: 'Hypertension & Heart Health', code: 'Hypertension' },
                { cname: "Women's Health", code: 'WomensHealth' },
                { cname: 'Facial Rejuvenation', code: 'FacialRejuvenation' }
            ]
        },
        {
            name: 'General Yoga',
            classes: [
                { cname: 'Power Yoga', code: 'Power' },
                { cname: 'Restorative Yoga', code: 'Restorative' },
                { cname: 'Vinyasa Flow', code: 'Vinyasa' }
            ]
        },
        {
            name: 'Kids Yoga',
            classes: [
                { cname: 'Kids Basics', code: 'Kids' }
            ]
        }
    ];
  }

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
    interestedClass: [null],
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
