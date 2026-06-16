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
    this.translateService.get([
      'NAVBAR.HOME', 'NAVBAR.ABOUT', 'NAVBAR.CLASSES', 'NAVBAR.GENERAL_CLASSES', 'NAVBAR.KIDS_CLASSES',
      'NAVBAR.THERAPY_BACK_PAIN', 'NAVBAR.THERAPY_NECK_SHOULDER', 'NAVBAR.THERAPY_STRESS_ANXIETY',
      'NAVBAR.THERAPY_ARTHRITIS_JOINT', 'NAVBAR.THERAPY_HYPERTENSION_HEART', 'NAVBAR.THERAPY_WOMENS_HEALTH',
      'NAVBAR.THERAPY_FACIAL_REJUVENATION', 'NAVBAR.PRODUCTS', 'NAVBAR.CONTACT'
    ]).subscribe(translations => {
      this.items = [
        {
          label: translations['NAVBAR.HOME'],
          icon: 'pi pi-home',
          routerLink: '/'
        },
        {
          label: translations['NAVBAR.ABOUT'],
          icon: 'pi pi-user',
          routerLink: '/about'
        },
        {
          label: translations['NAVBAR.CLASSES'],
          icon: 'pi pi-calendar',
          items: [
            {
              label: 'Therapeutic Yoga',
              icon: 'pi pi-heart',
              items: [
                {
                  label: translations['NAVBAR.THERAPY_BACK_PAIN'],
                  routerLink: '/classes',
                  queryParams: { category: 'BackPain' }
                },
                {
                  label: translations['NAVBAR.THERAPY_NECK_SHOULDER'],
                  routerLink: '/classes',
                  queryParams: { category: 'NeckShoulder' }
                },
                {
                  label: translations['NAVBAR.THERAPY_STRESS_ANXIETY'],
                  routerLink: '/classes',
                  queryParams: { category: 'StressAnxiety' }
                },
                {
                  label: translations['NAVBAR.THERAPY_ARTHRITIS_JOINT'],
                  routerLink: '/classes',
                  queryParams: { category: 'Arthritis' }
                },
                {
                  label: translations['NAVBAR.THERAPY_HYPERTENSION_HEART'],
                  routerLink: '/classes',
                  queryParams: { category: 'Hypertension' }
                },
                {
                  label: translations['NAVBAR.THERAPY_WOMENS_HEALTH'],
                  routerLink: '/classes',
                  queryParams: { category: 'WomensHealth' }
                },
                {
                  label: translations['NAVBAR.THERAPY_FACIAL_REJUVENATION'],
                  routerLink: '/classes',
                  queryParams: { category: 'FacialRejuvenation' }
                }
              ]
            },
            {
              label: translations['NAVBAR.GENERAL_CLASSES'],
              icon: 'pi pi-users',
              items: [
                {
                  label: 'Power Yoga',
                  routerLink: '/classes',
                  queryParams: { category: 'Power' }
                },
                {
                  label: 'Restorative Yoga',
                  routerLink: '/classes',
                  queryParams: { category: 'Restorative' }
                },
                {
                  label: 'Vinyasa Flow',
                  routerLink: '/classes',
                  queryParams: { category: 'Vinyasa' }
                }
              ]
            },
            {
              label: translations['NAVBAR.KIDS_CLASSES'],
              icon: 'pi pi-face-smile',
              items: [
                {
                  label: 'Kids Basics',
                  routerLink: '/classes',
                  queryParams: { category: 'Kids' }
                }
              ]
            },
            {
              separator: true
            },
            {
              label: 'View All Classes',
              icon: 'pi pi-search',
              routerLink: '/classes'
            }
          ]
        },
        {
          label: translations['NAVBAR.PRODUCTS'],
          icon: 'pi pi-shopping-bag',
          routerLink: '/products'
        },
        {
          label: translations['NAVBAR.CONTACT'],
          icon: 'pi pi-envelope',
          routerLink: '/',
          fragment: 'contact-section'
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