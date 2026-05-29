import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  product: any; // We'll keep it flexible since products could vary
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  // State signal
  private cartItemsSignal = signal<CartItem[]>([]);

  // Computed signals for UI binding
  cartItems = this.cartItemsSignal.asReadonly();
  
  cartTotalCount = computed(() => {
    return this.cartItemsSignal().reduce((total, item) => total + item.quantity, 0);
  });

  cartTotalPrice = computed(() => {
    return this.cartItemsSignal().reduce((total, item) => total + (item.product.price * item.quantity), 0);
  });

  constructor() {
    this.loadCart();
  }

  addToCart(product: any, quantity: number = 1) {
    this.cartItemsSignal.update(items => {
      const existingItem = items.find(i => i.product.id === product.id);
      if (existingItem) {
        return items.map(i => 
          i.product.id === product.id 
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        return [...items, { product, quantity }];
      }
    });
    this.saveCart();
  }

  removeFromCart(productId: number) {
    this.cartItemsSignal.update(items => items.filter(i => i.product.id !== productId));
    this.saveCart();
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    this.cartItemsSignal.update(items => 
      items.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
    this.saveCart();
  }

  clearCart() {
    this.cartItemsSignal.set([]);
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('yoga_cart', JSON.stringify(this.cartItemsSignal()));
  }

  private loadCart() {
    const saved = localStorage.getItem('yoga_cart');
    if (saved) {
      try {
        this.cartItemsSignal.set(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart data');
      }
    }
  }
}
