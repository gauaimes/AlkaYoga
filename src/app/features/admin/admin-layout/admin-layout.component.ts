import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, MenuModule, ButtonModule],
  templateUrl: './admin-layout.component.html'
})
export class AdminLayoutComponent {
  authService = inject(AuthService);

  menuItems: MenuItem[] = [
    {
      label: 'Admin Dashboard',
      items: [
        {
          label: 'Manage Classes',
          icon: 'pi pi-fw pi-calendar',
          routerLink: '/admin/classes'
        },
        {
          label: 'Manage Products',
          icon: 'pi pi-fw pi-shopping-bag',
          routerLink: '/admin/products'
        },
        {
          label: 'Purchase Inquiries',
          icon: 'pi pi-fw pi-envelope',
          routerLink: '/admin/inquiries'
        }
      ]
    },
    {
      label: 'System',
      items: [
        {
          label: 'Back to Site',
          icon: 'pi pi-fw pi-home',
          routerLink: '/'
        },
        {
          label: 'Logout',
          icon: 'pi pi-fw pi-sign-out',
          command: () => this.authService.logout()
        }
      ]
    }
  ];
}
