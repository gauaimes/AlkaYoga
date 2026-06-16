import { ApplicationConfig } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router'; // <-- Add this import
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { routes } from './app.routes';           // <-- Add this import
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyCustomPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{violet.50}',
            100: '{violet.100}',
            200: '{violet.200}',
            300: '{violet.300}',
            400: '{violet.400}',
            500: '{violet.500}',
            600: '{violet.600}',
            700: '{violet.700}',
            800: '{violet.800}',
            900: '{violet.900}',
            950: '{violet.950}'
        },
        colorScheme: {
            light: {
                surface: {
                    0: '#ffffff',
                    50: '{zinc.50}',
                    100: '{zinc.100}',
                    200: '{zinc.200}',
                    300: '{zinc.300}',
                    400: '{zinc.400}',
                    500: '{zinc.500}',
                    600: '{zinc.600}',
                    700: '{zinc.700}',
                    800: '{zinc.800}',
                    900: '{zinc.900}',
                    950: '{zinc.950}'
                }
            },
            dark: {
                surface: {
                    0: '#ffffff',
                    50: '{slate.50}',
                    100: '{slate.100}',
                    200: '{slate.200}',
                    300: '{slate.300}',
                    400: '{slate.400}',
                    500: '{slate.500}',
                    600: '{slate.600}',
                    700: '{slate.700}',
                    800: '{slate.800}',
                    900: '{slate.900}',
                    950: '{slate.950}'
                }
            }
        }
    }
});

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

export const appConfig: ApplicationConfig = {
    providers: [
        provideTranslateService({ defaultLanguage: 'en' }),
        provideTranslateHttpLoader({ prefix: './assets/i18n/', suffix: '.json' }),
        provideRouter(routes, withInMemoryScrolling({
            scrollPositionRestoration: 'enabled',
            anchorScrolling: 'enabled',

        })), // <-- Essential: Enables your home page loading via router-outlet
        provideHttpClient(withInterceptors([jwtInterceptor])),
        provideAnimationsAsync(), // <-- Added for responsive PrimeNG menus
        providePrimeNG({
            theme: {
                preset: MyCustomPreset,
                options: {
                    darkModeSelector: '.my-app-dark',
                    cssLayer: {
                        name: 'primeng',
                        order: 'theme, base, primeng'
                    }
                }
            }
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
