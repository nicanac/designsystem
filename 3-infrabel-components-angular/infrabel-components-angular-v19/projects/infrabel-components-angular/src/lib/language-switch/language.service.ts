import { Inject, Injectable } from '@angular/core';
import { StorageKey } from '../storage-key.enum';
import { DOCUMENT } from '@angular/common';
import { Language } from './language.enum';

/**
 * Represents a language option in the Language switch.
 */
export interface LanguageOption {
  /**
   * Language label.
   */
  label: string;
  /**
   * Language value (usually 2 letters).
   */
  value: string;
}

/**
 * Represents the available languages and the default language for the application.
 */
export interface AppLanguages {
  /**
   * Array of Languages of the application.
   */
  languages: Array<LanguageOption>;
  /**
   * Default language of the application.
   */
  defaultLanguage: Language | string;
}

/**
 * Service for managing language settings and operations.
 */
@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private window: Window;
  /**
   * Represents the default configuration for the language service.
   */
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

  /**
   * Sets the selected language in the local storage.
   * @param language The language to set.
   */
  public setLanguage(language: string): void {
    this.window.localStorage.setItem(StorageKey.LANG, language);
  }

  /**
   * Returns the default configuration for the language service.
   * @returns The default configuration.
   */
  public getDefaultConfig(): AppLanguages {
    return this.defaultConfig;
  }

  /**
   * Sets the default language for the language service.
   * @param defaultLanguage The default language to set.
   * @default Language.EN
   */
  public setDefaultLanguage(defaultLanguage: Language) {
    this.defaultConfig.defaultLanguage = defaultLanguage;
  }

  /**
   * Sets the default languages for the language service.
   * @param defaultLanguages The default languages to set.
   * @default  
   [
      { label: 'English', value: Language.EN },
      { label: 'Français', value: Language.FR },
      { label: 'Nederlands', value: Language.NL },
    ]
   */
  public setDefaultLanguages(defaultLanguages: LanguageOption[]): void {
    this.defaultConfig.languages = defaultLanguages;
  }

  /**
   * Returns the currently selected language from localStorage.
   * If no language is selected, returns the default language.
   * @returns The currently selected language.
   */
  public getLanguage(): string {
    return (
      this.window.localStorage.getItem(StorageKey.LANG) ||
      this.defaultConfig.defaultLanguage
    );
  }
}

