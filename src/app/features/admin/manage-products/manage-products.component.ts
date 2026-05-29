import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TextareaModule,
    FileUploadModule,
    InputNumberModule
  ],
  templateUrl: './manage-products.component.html'
})
export class ManageProductsComponent implements OnInit {
  products: any[] = [];
  displayDialog: boolean = false;

  ngOnInit() {
    this.products = [
      { id: 1, title: 'Premium Yoga Mat', price: 65.00, stock: 15, category: 'Equipment' },
      { id: 2, title: 'Cork Blocks (Set of 2)', price: 30.00, stock: 42, category: 'Props' }
    ];
  }

  showDialogToAdd() {
    this.displayDialog = true;
  }

  saveProduct() {
    this.displayDialog = false;
    // In a real app, call service to save to .NET API
  }
}
