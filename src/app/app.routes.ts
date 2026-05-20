import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        loadComponent: () => import("./features/home/home/home").then(m => m.Home)
    },
    {
        path: "classes",
        loadComponent: () => import("./features/classes/classes.component").then(m => m.ClassesComponent)
    }
];
