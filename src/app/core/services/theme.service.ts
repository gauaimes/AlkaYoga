import { Injectable, signal, effect } from '@angular/core';
import { updatePrimaryPalette, palette } from '@primeuix/themes';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  isDarkMode = signal<boolean>(this.getStoredDarkMode());
  selectedColor = signal<string>(localStorage.getItem('color') || '#2D5A27');

  constructor() {
    // Elegant Angular Signal effect that runs automatically whenever dark mode or color modifications change
    effect(() => {
      const html = document.documentElement;
      if (this.isDarkMode()) {
        html.classList.add('my-app-dark');
      } else {
        html.classList.remove('my-app-dark');
      }
    });

    // Handle color updates safely after app rendering cycle clears
    effect(() => {
      const color = this.selectedColor();
      try {
        updatePrimaryPalette(palette(color) as any);
      } catch (e) {
        console.warn('Theme palette initialization deferred safely.');
      }
    });
  }

  toggleDarkMode() {
    this.isDarkMode.set(!this.isDarkMode());
    localStorage.setItem('dark', String(this.isDarkMode()));
  }

  updateTheme(color: string) {
    this.selectedColor.set(color);
    localStorage.setItem('color', color);
  }

  private getStoredDarkMode(): boolean {
    return localStorage.getItem('dark') === 'true';
  }
}


// import { Injectable, effect, signal } from '@angular/core';
// import { updatePrimaryPalette, updatePreset, palette } from '@primeuix/themes';

// // Surface palettes tailored to match each of the 4 primary colors
// const surfacePalettes: Record<string, any> = {
//   '#2D5A27': { // Forest Earth
//     light: {
//       0: '#ffffff', 50: '#f8faf9', 100: '#f1f4f2', 200: '#e2e9e5', 300: '#ccd8d1', 400: '#afc0b8', 500: '#8ca196', 600: '#6b7f75', 700: '#54635c', 800: '#3f4a45', 900: '#2c3330', 950: '#161a18'
//     },
//     dark: {
//       0: '#ffffff', 50: '#161a18', 100: '#1c221f', 200: '#252c28', 300: '#2e3732', 400: '#3a443e', 500: '#4a564f', 600: '#5f6d65', 700: '#7b8981', 800: '#9ba8a1', 900: '#c1ccc6', 950: '#0E1210'
//     }
//   },
//   '#BC6C25': { // Warm Clay (Stone/Orange tint)
//     light: {
//       0: '#ffffff', 50: '#faf8f6', 100: '#f4f0ec', 200: '#e8dfd5', 300: '#d5c6b6', 400: '#c1aa96', 500: '#ab8f78', 600: '#8f735c', 700: '#735845', 800: '#5a4333', 900: '#423024', 950: '#2b1f17'
//     },
//     dark: {
//       0: '#ffffff', 50: '#1a1411', 100: '#241a15', 200: '#2f231d', 300: '#3d2e26', 400: '#4d3a30', 500: '#61493d', 600: '#785b4d', 700: '#917161', 800: '#ad8a77', 900: '#c7a693', 950: '#110d0a'
//     }
//   },
//   '#1B4965': { // Deep Sea (Slate/Blue tint)
//     light: {
//       0: '#ffffff', 50: '#f6f8fa', 100: '#edf1f5', 200: '#dce4ec', 300: '#c3d1de', 400: '#a3b9cb', 500: '#839fb7', 600: '#64839c', 700: '#4d6980', 800: '#3b5164', 900: '#293a49', 950: '#17222c'
//     },
//     dark: {
//       0: '#ffffff', 50: '#12181d', 100: '#182128', 200: '#212d37', 300: '#2c3c4a', 400: '#384d5e', 500: '#476075', 600: '#59758d', 700: '#708ea5', 800: '#8ba6bc', 900: '#a7bfd1', 950: '#0b1014'
//     }
//   },
//   '#6D597A': { // Soft Lavender (Mauve tint)
//     light: {
//       0: '#ffffff', 50: '#faf8fa', 100: '#f3f0f4', 200: '#e5dfe7', 300: '#d0c6d3', 400: '#baacbe', 500: '#a392a8', 600: '#88768e', 700: '#6d5d72', 800: '#534657', 900: '#3b313e', 950: '#231d25'
//     },
//     dark: {
//       0: '#ffffff', 50: '#181519', 100: '#201c22', 200: '#2a262c', 300: '#37313a', 400: '#463e49', 500: '#584f5c', 600: '#6d6272', 700: '#857889', 800: '#9e91a2', 900: '#b8acbb', 950: '#100e11'
//     }
//   }
// };

// @Injectable({
//   providedIn: 'root',
// })
// export class ThemeService {
//   isDarkMode = signal<boolean>(this.getStoredDarkMode());
//   selectedColor = signal<string>(this.getStoredColor() || '#2D5A27'); // Default Forest Green

//   constructor() {
//     // Apply the initial theme on load
//     this.applyTheme(this.selectedColor(), this.isDarkMode());
//   }

//   // The main function to switch the vibe
//   updateTheme(color: string) {
//     this.selectedColor.set(color);
//     localStorage.setItem('yoga-primary-color', color);
//     this.applyTheme(color, this.isDarkMode());
//   }

//   toggleDarkMode() {
//     this.isDarkMode.update((val) => !val);
//     localStorage.setItem('yoga-dark-mode', String(this.isDarkMode()));
//     this.applyTheme(this.selectedColor(), this.isDarkMode());
//   }

//   private applyTheme(color: string, dark: boolean) {
//     // 1. Update the Primary Palette (50-950) based on your HEX choice
//     updatePrimaryPalette(palette(color) as any);

//     // 2. Update the Surface Palette (backgrounds) dynamically based on the chosen color
//     const surfaces = surfacePalettes[color] || surfacePalettes['#2D5A27'];
//     updatePreset({
//       semantic: {
//         colorScheme: {
//           light: {
//             surface: surfaces.light
//           },
//           dark: {
//             surface: surfaces.dark
//           }
//         }
//       }
//     });

//     // 3. Handle the HTML class for Dark Mode
//     const element = document.querySelector('html');
//     if (element) {
//       if (dark) {
//         element.classList.add('my-app-dark');
//       } else {
//         element.classList.remove('my-app-dark');
//       }
//     }
//   }

//   private getStoredDarkMode(): boolean {
//     return localStorage.getItem('yoga-dark-mode') === 'true';
//   }

//   private getStoredColor(): string | null {
//     return localStorage.getItem('yoga-primary-color');
//   }
// }