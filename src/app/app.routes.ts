import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import("./features/home/home/home").then(m => m.Home)
    },
    {
        path: "classes",
        loadComponent: () => import("./features/classes/classes.component").then(m => m.ClassesComponent)
    },
    {
        path: "login",
        loadComponent: () => import("./features/auth/login/login.component").then(m => m.LoginComponent)
    },
    {
        path: "register",
        loadComponent: () => import("./features/auth/register/register.component").then(m => m.RegisterComponent)
    },
    {
        path: "admin",
        loadComponent: () => import("./features/admin/admin-layout/admin-layout.component").then(m => m.AdminLayoutComponent),
        canActivate: [adminGuard],
        children: [
            {
                path: "",
                redirectTo: "classes",
                pathMatch: "full"
            },
            {
                path: "classes",
                loadComponent: () => import("./features/admin/manage-classes/manage-classes.component").then(m => m.ManageClassesComponent)
            },
            {
                path: "products",
                loadComponent: () => import("./features/admin/manage-products/manage-products.component").then(m => m.ManageProductsComponent)
            }
        ]
    }
];
