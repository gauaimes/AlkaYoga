import { Injectable, computed, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';

export type SupportedLanguage = 'en' | 'hi' | 'gu';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private translateService = inject(TranslateService);
  private primengConfig = inject(PrimeNG);
  
  private currentLangSignal = signal<SupportedLanguage>('en');
  
  public currentLanguage = computed(() => this.currentLangSignal());

  constructor() {
    this.translateService.addLangs(['en', 'hi', 'gu']);
    this.translateService.setDefaultLang('en');
    
    // Check local storage for saved language preference
    const savedLang = localStorage.getItem('app-lang') as SupportedLanguage;
    const initialLang = savedLang && ['en', 'hi', 'gu'].includes(savedLang) ? savedLang : 'en';
    
    this.setLanguage(initialLang);
  }

  setLanguage(lang: SupportedLanguage) {
    this.currentLangSignal.set(lang);
    this.translateService.use(lang).subscribe(() => {
      localStorage.setItem('app-lang', lang);
      // Optional: Update PrimeNG Config with translated internal strings here
      // For instance, fetch 'primeng' object from the loaded translations and apply it
      this.translateService.get('primeng').subscribe(res => {
        if (res) {
          this.primengConfig.setTranslation(res);
        }
      });
    });
  }

  get availableLanguages() {
    return [
      { code: 'en', name: 'English' },
      { code: 'hi', name: 'हिन्दी' },
      { code: 'gu', name: 'ગુજરાતી' }
    ];
  }
}
