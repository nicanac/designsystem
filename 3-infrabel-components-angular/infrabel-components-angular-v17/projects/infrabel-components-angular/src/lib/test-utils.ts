import { StorageKey } from './storage-key.enum';

import {
  TranslocoTestingModule,
  TranslocoTestingOptions,
} from '@jsverse/transloco';
import en from '../assets/i18n/infrabel/en.json';
import fr from '../assets/i18n/infrabel/fr.json';

export function getTranslocoModule(options: TranslocoTestingOptions = {}) {
  return TranslocoTestingModule.forRoot({
    langs: { en, fr },
    translocoConfig: {
      availableLangs: ['en', 'fr'],
      defaultLang: 'en',
    },
    preloadLangs: true,
    ...options,
  });
}
let session: Record<string, any> = {
  [StorageKey.CONFIGURATION]: { envName: 'ACC' },
};

let local: Record<string, any> = {
  [StorageKey.THEME]: 'dark',
};
export const mockSessionStorage = {
  getItem: (key: string): string =>
    key in session ? JSON.stringify(session[key]) : null,
  setItem: (key: string, value: string) => {
    session[key] = `${value}`;
  },
  removeItem: (key: string) => {
    delete session[key];
  },
  clear: () => {
    session = {};
  },
};
export const mockLocalStorage = {
  getItem: (key: string): string =>
    key in local ? JSON.stringify(local[key]) : null,
  setItem: (key: string, value: string) => {
    local[key] = `${value}`;
  },
  removeItem: (key: string) => {
    delete local[key];
  },
  clear: () => {
    local = {};
  },
};
