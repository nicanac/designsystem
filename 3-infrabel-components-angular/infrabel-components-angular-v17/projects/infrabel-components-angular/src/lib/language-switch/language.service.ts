import { TranslocoService } from '@jsverse/transloco';
import { Inject, Injectable, inject } from '@angular/core';
import { StorageKey } from '../storage-key.enum';
import { DOCUMENT } from '@angular/common';
import { Language } from './language.enum';

export interface LanguageOption {
  label: string;
  value: string;
}

export interface AppLanguages {
  languages: Array<LanguageOption>;
  defaultLanguage: Language | string;
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private window: Window;
  private translocoService = inject(TranslocoService);
  private defaultConfig: AppLanguages = {
    languages: [
      { label: 'English', value: Language.EN },
      { label: 'Français', value: Language.FR },
      { label: 'Nederlands', value: Language.NL },
    ],
    defaultLanguage: Language.EN,
  };

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.window = document.defaultView;
  }

  public setLanguage(language: string): void {
    this.window.localStorage.setItem(StorageKey.LANG, language);
  }

  public getDefaultConfig(): AppLanguages {
    return this.defaultConfig;
  }

  public setDefaultLanguage(defaultLanguage: Language) {
    this.defaultConfig.defaultLanguage = defaultLanguage;
  }

  public setDefaultLanguages(defaultLanguages: LanguageOption[]): void {
    this.defaultConfig.languages = defaultLanguages;
  }

  public getLanguage(): string {
    return (
      this.window.localStorage.getItem(StorageKey.LANG) ||
      this.defaultConfig.defaultLanguage
    );
  }
}

