import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Pipe({
  name: 'localize',
  standalone: true,
  pure: false // Impure so it updates automatically when the language signal changes
})
export class LocalizePipe implements PipeTransform {
  private langService = inject(LanguageService);

  transform(obj: any, fieldName: string): string {
    if (!obj) return '';

    const currentLang = this.langService.currentLanguage();
    
    // If English, just return the base field (e.g. 'title')
    if (currentLang === 'en') {
      return obj[fieldName] || '';
    }

    // For other languages, look for fieldName_langCode (e.g. 'title_hi')
    const localizedField = `${fieldName}_${currentLang}`;
    
    // If the localized field exists and is not empty, return it. Otherwise fallback to English.
    return obj[localizedField] || obj[fieldName] || '';
  }
}
