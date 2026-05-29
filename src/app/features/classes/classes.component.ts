import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { ClassService, YogaClass } from '../../core/services/class.service';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { TextareaModule } from 'primeng/textarea';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { LocalizePipe } from '../../core/pipes/localize.pipe';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, 
    ButtonModule, TagModule, InputTextModule, 
    DialogModule, ToastModule, AutoCompleteModule, TextareaModule, IconFieldModule, InputIconModule, LocalizePipe
  ],
  providers: [MessageService],
  templateUrl: './classes.component.html',
  styleUrl: './classes.component.css'
})
export class ClassesComponent implements OnInit {
  classService = inject(ClassService);
  route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);

  allClasses: YogaClass[] = [];
  classes: YogaClass[] = [];
  selectedCategory: string | null = null;
  searchQuery: string = '';

  // Inquiry Dialog State
  displayInquiryDialog: boolean = false;
  selectedClassForInquiry: YogaClass | null = null;
  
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
    contactMethod: ['whatsapp', Validators.required],
    notes: ['']
  });

  ngOnInit() {
    this.classService.getClasses().subscribe((data) => {
      this.allClasses = data;
      this.filterClasses();
    });

    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || null;
      this.filterClasses();
    });
  }

  filterClasses() {
    let filtered = this.allClasses;
    
    if (this.selectedCategory) {
      filtered = filtered.filter(c => c.category.toLowerCase() === this.selectedCategory?.toLowerCase());
    }
    
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.instructor.toLowerCase().includes(q) || 
        c.description.toLowerCase().includes(q)
      );
    }
    
    this.classes = filtered;
  }

  getSeverity(difficulty: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'All Levels': return 'info';
      case 'Intermediate': return 'warn';
      case 'Advanced': return 'danger';
      default: return 'info';
    }
  }

  openInquiry(yogaClass: YogaClass) {
    this.selectedClassForInquiry = yogaClass;
    this.displayInquiryDialog = true;
    this.inquiryForm.reset({ contactMethod: 'whatsapp' });
  }

  submitInquiry() {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    // Mock sending inquiry for the class
    this.messageService.add({
      severity: 'success',
      summary: 'Inquiry Sent',
      detail: `Your request for ${this.selectedClassForInquiry?.title} has been sent. We'll contact you soon!`,
      life: 5000
    });

    this.displayInquiryDialog = false;
  }
}
