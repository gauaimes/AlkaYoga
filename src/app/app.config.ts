import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';

const MyYogaPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f4f7f4',
      100: '#e3eae2',
      200: '#c7d5c5',
      300: '#a3b8a1',
      400: '#7a9678',
      500: '#2D5A27',
      600: '#264d21',
      700: '#1f3e1b',
      800: '#183115',
      900: '#132811',
      950: '#0a1609'
    }
  }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),

    providePrimeNG({
      theme: {
        preset: MyYogaPreset,
        options: {
          darkModeSelector: '.my-app-dark',
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng'
          }
        }
      },
      ripple: true
    })
  ]
};

// import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// import { providePrimeNG } from 'primeng/config';
// import { definePreset } from '@primeuix/themes';
// import Aura from '@primeuix/themes/aura';

// import { routes } from './app.routes';

// const MyYogaPreset = definePreset(Aura, {
//     semantic: {
//         primary: {
//             // We map our custom HEX code to the 500 (Primary) slot
//             50: '#f4f7f4', 100: '#e3eae2', 200: '#c7d5c5',
//             300: '#a3b8a1', 400: '#7a9678', 500: '#2D5A27', // <--- Your Primary
//             600: '#264d21', 700: '#1f3e1b', 800: '#183115',
//             900: '#132811', 950: '#0a1609'
//         },
//         colorScheme: {
//             light: {
//                 surface: {
//                     0: '#ffffff', 50: '#f8faf9', 100: '#f1f4f2',
//                     200: '#e2e9e5', 300: '#ccd8d1', 400: '#afc0b8',
//                     500: '#8ca196', 600: '#6b7f75', 700: '#54635c',
//                     800: '#3f4a45', 900: '#2c3330', 950: '#161a18'
//                 }
//             },
//             dark: {
//                 // Here is your "Real Color" Dark Mode (Tinted Forest)
//                 surface: {
//                     0: '#ffffff', 50: '#161a18', 100: '#1c221f',
//                     200: '#252c28', 300: '#2e3732', 400: '#3a443e',
//                     500: '#4a564f', 600: '#5f6d65', 700: '#7b8981',
//                     800: '#9ba8a1', 900: '#c1ccc6', 950: '#0E1210' // <--- Ground Background
//                 }
//             }
//         }
//     }
// });

// export const appConfig: ApplicationConfig = {
//     providers: [
//         provideBrowserGlobalErrorListeners(),
//         provideRouter(routes),
//         provideAnimationsAsync(),
//         providePrimeNG({
//             theme: {
//                 preset: MyYogaPreset,
//                 options: {
//                     darkModeSelector: '.my-app-dark', // Manual toggle selector
//                     cssLayer: {
//                         name: 'primeng',
//                         order: 'tailwind-base, primeng, tailwind-utilities'
//                     }
//                 }
//             },
//             ripple: true // Enable that "premium" click ripple effect
//         })
//     ]
// };
