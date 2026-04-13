import { Injectable, effect, signal } from '@angular/core';
import { updatePrimaryPalette, updateSurfacePalette, palette } from '@primeuix/themes';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {// We use Signals (the latest Angular feature) for reactive state
  isDarkMode = signal<boolean>(this.getStoredDarkMode());
  selectedColor = signal<string>(this.getStoredColor() || '#2D5A27'); // Default Forest Green

  constructor() {
    // Whenever the state changes, we automatically apply the theme
    effect(() => {
      this.applyTheme(this.selectedColor(), this.isDarkMode());
    });
  }

  // The main function to switch the vibe
  updateTheme(color: string) {
    this.selectedColor.set(color);
    localStorage.setItem('yoga-primary-color', color);
  }

  toggleDarkMode() {
    this.isDarkMode.update((val) => !val);
    localStorage.setItem('yoga-dark-mode', String(this.isDarkMode()));
  }

  private applyTheme(color: string, dark: boolean) {
    // 1. Update the Primary Palette (50-950) based on your HEX choice
    updatePrimaryPalette(palette(color)as any);

    // 2. Handle the HTML class for Dark Mode
    const element = document.querySelector('html');
    if (element) {
      if (dark) {
        element.classList.add('my-app-dark');
      } else {
        element.classList.remove('my-app-dark');
      }
    }
  }

  private getStoredDarkMode(): boolean {
    return localStorage.getItem('yoga-dark-mode') === 'true';
  }

  private getStoredColor(): string | null {
    return localStorage.getItem('yoga-primary-color');
  }
}