import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

interface Product {
  id: number;
  title: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  description: string;
}

import { CartService } from '../../core/services/cart.service';

import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, TagModule, ToastModule, InputTextModule, IconFieldModule, InputIconModule],
  providers: [MessageService],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = ['All'];
  selectedCategory: string = 'All';
  searchQuery: string = '';

  private messageService = inject(MessageService);
  private cartService = inject(CartService);

  ngOnInit() {
    // Mock Product Data
    const mockProducts: Product[] = [
      {
        id: 1,
        title: 'Premium Eco Yoga Mat',
        price: 65.00,
        stock: 15,
        category: 'Equipment',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=600',
        description: 'Sustainable, non-slip yoga mat made from natural rubber. Excellent grip and joint support for all practices.'
      },
      {
        id: 2,
        title: 'Natural Cork Blocks (Set of 2)',
        price: 30.00,
        stock: 42,
        category: 'Props',
        image: 'https://images.unsplash.com/photo-1593810451137-5dc55105dace?auto=format&fit=crop&q=80&w=600',
        description: 'Durable and supportive cork blocks to help deepen your stretches and maintain proper alignment.'
      },
      {
        id: 3,
        title: 'Organic Cotton Yoga Strap',
        price: 15.00,
        stock: 50,
        category: 'Props',
        image: 'https://images.unsplash.com/photo-1518611507436-f9221403cca2?auto=format&fit=crop&q=80&w=600',
        description: '8-foot organic cotton strap with adjustable D-ring closure. Perfect for increasing flexibility.'
      },
      {
        id: 4,
        title: 'Meditation Cushion (Zafu)',
        price: 45.00,
        stock: 10,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1591124659146-24baeb50ef25?auto=format&fit=crop&q=80&w=600',
        description: 'Buckwheat-filled meditation cushion providing ergonomic support for long sitting sessions.'
      },
      {
        id: 5,
        title: 'Lavender Eye Pillow',
        price: 20.00,
        stock: 25,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
        description: 'Soothing eye pillow filled with organic flaxseed and dried lavender for ultimate relaxation during Savasana.'
      }
    ];

    this.products = mockProducts;
    
    // Extract unique categories
    const cats = [...new Set(this.products.map(p => p.category))];
    this.categories = ['All', ...cats];
  }

  get filteredProducts(): Product[] {
    let filtered = this.products;
    
    if (this.selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }
    
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    
    return filtered;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.messageService.add({ 
      severity: 'success', 
      summary: 'Added to Cart', 
      detail: `${product.title} has been added to your shopping cart.` 
    });
  }
}
