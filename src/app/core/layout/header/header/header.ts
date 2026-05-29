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
import { CartService } from '../../../services/cart.service';
import { RouterLink } from '@angular/router';
import { BadgeModule } from 'primeng/badge';
import { TooltipModule } from 'primeng/tooltip';
import { MenuModule } from 'primeng/menu';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MenubarModule,
    ButtonModule,
    BadgeModule,
    RouterLink,
    TooltipModule,
    MenuModule,
    TranslateModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  themeService = inject(ThemeService);
  authService = inject(AuthService);
  cartService = inject(CartService);
  langService = inject(LanguageService);
  translateService = inject(TranslateService);

  items: MenuItem[] = [];
  langItems: MenuItem[] = [];

  ngOnInit() {
    this.langService.currentLanguage; // We could use an effect, but translateService.onLangChange is easier

    this.translateService.onLangChange.subscribe(() => {
      this.updateMenu();
    });
    this.updateMenu();

    this.langItems = this.langService.availableLanguages.map(lang => ({
      label: lang.name,
      command: () => this.langService.setLanguage(lang.code as any)
    }));
  }

  updateMenu() {
    this.translateService.get(['NAVBAR.HOME', 'NAVBAR.ABOUT', 'NAVBAR.CLASSES', 'NAVBAR.PRODUCTS', 'NAVBAR.CONTACT']).subscribe(translations => {
      this.items = [
        {
          label: translations['NAVBAR.HOME'],
          icon: 'pi pi-home',
          routerLink: '/'
        },
        {
          label: translations['NAVBAR.ABOUT'],
          icon: 'pi pi-user'
        },
        {
          label: translations['NAVBAR.CLASSES'],
          icon: 'pi pi-calendar',
          routerLink: '/classes'
        },
        {
          label: translations['NAVBAR.PRODUCTS'],
          icon: 'pi pi-shopping-bag',
          routerLink: '/products'
        },
        {
          label: translations['NAVBAR.CONTACT'],
          icon: 'pi pi-envelope'
        }
      ];
    });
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