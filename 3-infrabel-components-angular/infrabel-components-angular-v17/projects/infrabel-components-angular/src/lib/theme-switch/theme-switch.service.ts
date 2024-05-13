import { Inject, Injectable } from '@angular/core';
import { StorageKey } from '../storage-key.enum';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
export type Theme = 'dark' | 'light';
@Injectable({
  providedIn: 'root',
})
export class ThemeSwitchService {
  theme$: BehaviorSubject<Theme>;
  private window: Window;

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.window = document.defaultView;
    this.theme$ = new BehaviorSubject(this.getTheme());
  }

  public setTheme(theme: Theme): void {
    if (theme !== this.getTheme()) {
      this.window.localStorage.setItem(StorageKey.THEME, theme);
      this.theme$.next(theme);
    }
  }

  public getTheme(): Theme {
    return <Theme>this.window.localStorage.getItem(StorageKey.THEME);
  }
}

