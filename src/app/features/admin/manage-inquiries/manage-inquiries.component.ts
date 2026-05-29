import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

interface Inquiry {
  id: string;
  type: 'Product' | 'Class';
  customerName: string;
  phone: string;
  email: string;
  address?: string;
  items: string;
  total?: number;
  contactMethod: string;
  status: string;
  date: Date;
  notes?: string;
}

@Component({
  selector: 'app-manage-inquiries',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    TableModule, 
    ButtonModule, 
    TagModule, 
    AutoCompleteModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule
  ],
  templateUrl: './manage-inquiries.component.html'
})
export class ManageInquiriesComponent implements OnInit {
  inquiries: Inquiry[] = [];
  filteredInquiries: Inquiry[] = [];
  searchQuery: string = '';

  statusOptions = [
    { label: 'Pending', value: 'Pending' },
    { label: 'Contacted', value: 'Contacted' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' }
  ];

  filteredStatusOptions: any[] = [];

  filterStatusOptions(event: AutoCompleteCompleteEvent) {
    let query = event.query.toLowerCase();
    this.filteredStatusOptions = this.statusOptions.filter(opt => opt.label.toLowerCase().includes(query));
  }

  ngOnInit() {
    this.inquiries = [
      {
        id: 'REQ-001',
        type: 'Product',
        customerName: 'Alice Smith',
        phone: '15551234567',
        email: 'alice@example.com',
        address: '456 Yoga Blvd, NY',
        items: '2x Premium Yoga Mat, 1x Cork Blocks',
        total: 160.00,
        contactMethod: 'whatsapp',
        status: 'Pending',
        date: new Date(new Date().setDate(new Date().getDate() - 1))
      },
      {
        id: 'REQ-002',
        type: 'Class',
        customerName: 'Bob Jones',
        phone: '15559876543',
        email: 'bob@example.com',
        items: 'Vinyasa Flow (Advanced)',
        contactMethod: 'phone',
        status: 'Contacted',
        date: new Date(),
        notes: 'Has lower back issues.'
      }
    ];
    this.filteredInquiries = [...this.inquiries];
  }

  filterInquiries() {
    if (!this.searchQuery) {
      this.filteredInquiries = [...this.inquiries];
      return;
    }
    
    const query = this.searchQuery.toLowerCase();
    this.filteredInquiries = this.inquiries.filter(i => 
      i.customerName.toLowerCase().includes(query) ||
      i.id.toLowerCase().includes(query) ||
      i.email.toLowerCase().includes(query) ||
      i.phone.includes(query) ||
      i.items.toLowerCase().includes(query)
    );
  }

  getSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (status) {
      case 'Completed': return 'success';
      case 'Contacted': return 'info';
      case 'Pending': return 'warn';
      case 'Cancelled': return 'danger';
      default: return 'info';
    }
  }

  openWhatsApp(phone: string) {
    // Remove non-numeric characters for WhatsApp link
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  }
}
