import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';

import { MenuItem } from 'primeng/api';

import { ThemeService } from '../../../services/theme.service';
import { AuthService } from '../../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MenubarModule,
    ButtonModule,
    RouterLink
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  themeService = inject(ThemeService);
  authService = inject(AuthService);

  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: '/'
      },
      {
        label: 'About',
        icon: 'pi pi-user'
      },
      {
        label: 'Classes',
        icon: 'pi pi-calendar',
        routerLink: '/classes'
      },
      {
        label: 'Products',
        icon: 'pi pi-shopping-bag',
        routerLink: '/products'
      },
      {
        label: 'Contact',
        icon: 'pi pi-envelope'
      }
    ];
  }

  get isDark(): boolean {
    return this.themeService.isDarkMode();
  }
}


// import { Component, OnInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { MenubarModule } from 'primeng/menubar';
// import { ButtonModule } from 'primeng/button';
// import { PopoverModule } from 'primeng/popover';
// import { MenuItem } from 'primeng/api';
// import { ThemeService } from '../../../services/theme.service';
// @Component({
//   selector: 'app-header',
//   imports: [CommonModule, MenubarModule, ButtonModule, PopoverModule],
//   templateUrl: './header.html',
//   styleUrl: './header.css',
// })
// export class Header implements OnInit {
//   // Inject our Architect-level Service
//   themeService = inject(ThemeService);

//   items: MenuItem[] | undefined;

//   // Our Curated Yoga Palettes for the Client
//   colorOptions = [
//     { name: 'Forest Earth', code: '#2D5A27' },
//     { name: 'Warm Clay', code: '#BC6C25' },
//     { name: 'Deep Sea', code: '#1B4965' },
//     { name: 'Soft Lavender', code: '#6D597A' }
//   ];

//   ngOnInit() {
//     this.items = [
//       { label: 'Home', icon: 'pi pi-home' },
//       { label: 'About', icon: 'pi pi-user' },
//       { label: 'Classes', icon: 'pi pi-calendar' },
//       { label: 'Contact', icon: 'pi pi-envelope' }
//     ];
//   }
// }