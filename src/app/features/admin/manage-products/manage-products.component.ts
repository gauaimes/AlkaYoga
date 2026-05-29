import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    InputNumberModule,
    TextareaModule,
    FileUploadModule,
    AutoCompleteModule,
    IconFieldModule,
    InputIconModule
  ],
  templateUrl: './manage-products.component.html'
})
export class ManageProductsComponent implements OnInit {
  products: any[] = [];
  displayDialog: boolean = false;
  
  categories: string[] = ['Equipment', 'Props', 'Accessories', 'Apparel'];
  selectedCategory: string = '';
  searchQuery: string = '';

  filteredCategories: string[] = [];

  filterCategories(event: AutoCompleteCompleteEvent) {
    let query = event.query.toLowerCase();
    this.filteredCategories = this.categories.filter(c => c.toLowerCase().includes(query));
  }

  get filteredProducts() {
    if (!this.searchQuery) return this.products;
    const q = this.searchQuery.toLowerCase();
    return this.products.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  ngOnInit() {
    this.products = [
      { id: 1, title: 'Premium Yoga Mat', price: 65.00, stock: 15, category: 'Equipment' },
      { id: 2, title: 'Cork Blocks (Set of 2)', price: 30.00, stock: 42, category: 'Props' }
    ];
  }
  productForm: any = {};

  showDialogToAdd() {
    this.productForm = {};
    this.displayDialog = true;
  }

  saveProduct() {
    this.productForm.id = Date.now();
    this.productForm.category = this.selectedCategory;
    this.products.unshift({ ...this.productForm });
    this.displayDialog = false;
  }
}
