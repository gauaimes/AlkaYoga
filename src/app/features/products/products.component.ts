import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

interface Product {
  id: number;
  title: string;
  title_hi?: string;
  title_gu?: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  description: string;
  description_hi?: string;
  description_gu?: string;
}

import { CartService } from '../../core/services/cart.service';

import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { LocalizePipe } from '../../core/pipes/localize.pipe';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, TagModule, ToastModule, InputTextModule, IconFieldModule, InputIconModule, LocalizePipe],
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
        title_hi: 'प्रीमियम इको योगा मैट',
        title_gu: 'પ્રીમિયમ ઇકો યોગા મેટ',
        price: 65.00,
        stock: 15,
        category: 'Equipment',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=600',
        description: 'Sustainable, non-slip yoga mat made from natural rubber. Excellent grip and joint support for all practices.',
        description_hi: 'प्राकृतिक रबर से बना टिकाऊ, नॉन-स्लिप योगा मैट। उत्कृष्ट पकड़ और समर्थन।',
        description_gu: 'કુદરતી રબરમાંથી બનેલી ટકાઉ, નોન-સ્લિપ યોગા મેટ. ઉત્તમ પકડ અને ટેકો.'
      },
      {
        id: 2,
        title: 'Natural Cork Blocks (Set of 2)',
        title_hi: 'प्राकृतिक कॉर्क ब्लॉक्स (2 का सेट)',
        title_gu: 'નેચરલ કૉર્ક બ્લૉક્સ (2 નો સેટ)',
        price: 30.00,
        stock: 42,
        category: 'Props',
        image: 'https://images.unsplash.com/photo-1593810451137-5dc55105dace?auto=format&fit=crop&q=80&w=600',
        description: 'Durable and supportive cork blocks to help deepen your stretches and maintain proper alignment.',
        description_hi: 'खिंचाव को गहरा करने और उचित संरेखण बनाए रखने में मदद करने के लिए टिकाऊ कॉर्क ब्लॉक्स।',
        description_gu: 'સ્ટ્રેચને ઊંડું કરવામાં અને યોગ્ય ગોઠવણી જાળવવામાં મદદ કરવા માટે ટકાઉ કૉર્ક બ્લૉક્સ.'
      },
      {
        id: 3,
        title: 'Organic Cotton Yoga Strap',
        title_hi: 'ऑर्गेनिक कॉटन योगा स्ट्रैप',
        title_gu: 'ઓર્ગેનિક કોટન યોગા સ્ટ્રેપ',
        price: 15.00,
        stock: 50,
        category: 'Props',
        image: 'https://images.unsplash.com/photo-1518611507436-f9221403cca2?auto=format&fit=crop&q=80&w=600',
        description: '8ft organic cotton strap with durable D-ring closure. Perfect for extending your reach and improving flexibility.',
        description_hi: '8 फीट का ऑर्गेनिक कॉटन स्ट्रैप। अपनी पहुंच बढ़ाने के लिए बिल्कुल सही।',
        description_gu: '8 ફૂટનો ઓર્ગેનિક કોટન સ્ટ્રેપ. તમારી પહોંચ વધારવા માટે પરફેક્ટ.'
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
    this.messageService.clear();
    this.messageService.add({
      severity: 'success',
      summary: 'Added to Cart',
      detail: `${product.title} has been added to your shopping cart.`
    });
  }
}
