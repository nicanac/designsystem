import { Inject, Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { StorageKey } from '../storage-key.enum';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject, fromEvent, take } from 'rxjs';
import { InfUtils } from '../inf-utils';
export type Theme = 'dark' | 'light';
/**
 * Service responsible for managing the theme switching functionality. It observes changes from the OS switch mode, stores and provides the desired theme in localStorage, and updates the stylesheets accordingly.
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeSwitchService {
  theme$: BehaviorSubject<Theme>;

  private destroy$ = InfUtils.destroy();
  private window: Window;
  private stylesheet: HTMLLinkElement;
  private renderer: Renderer2;
  private _prevTheme: Theme;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private rendererFactory: RendererFactory2,
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.window = document.defaultView;
    this.theme$ = new BehaviorSubject(this.theme);

    fromEvent(this.window.matchMedia('(prefers-color-scheme: light)'), 'change')
      .pipe(this.destroy$())
      .subscribe((e: MediaQueryListEvent) => {
        this.setTheme(e.matches ? 'light' : 'dark');
      });
  }
  /**
   * Gets the current theme.
   * The theme is determined based on the user's preference or the default theme.
   *
   * @returns The current theme.
   */
  get theme(): Theme {
    const themeMediaPreference = this.window.matchMedia(
      '(prefers-color-scheme: light)',
    ).matches
      ? 'light'
      : 'dark';
    return (
      <Theme>this.window.localStorage.getItem(StorageKey.THEME) ||
      themeMediaPreference ||
      'light'
    );
  }

  get prevTheme(): Theme {
    return this._prevTheme;
  }
  set prevTheme(theme: Theme) {
    this._prevTheme = theme;
  }

  /**
   * Sets the theme for the application and updates the stylesheet accordingly.
   *
   * @param theme - The theme to be set.
   */
  public setTheme(theme: Theme): void {
    this.prevTheme = theme;
    // if (this.getTheme() === theme) return;
    this.window.localStorage.setItem(StorageKey.THEME, theme);
    this.theme$.next(theme);
    this.updateStylesheet();
  }

  /**
   * Sets the stylesheet for the theme switch service.
   * If the provided stylesheet is already set for the current theme, no action is taken.
   * @param stylesheet - The HTMLLinkElement representing the stylesheet to be set.
   */
  setStylesheet(stylesheet: HTMLLinkElement) {
    if (stylesheet?.href.includes(this.theme)) return;
    this.stylesheet = stylesheet;
  }

  private updateStylesheet() {
    const prevStylesheet = this.stylesheet;
    this.stylesheet = this.document.createElement('link');
    this.stylesheet.id = 'style-mode';
    this.stylesheet.rel = 'stylesheet';
    this.stylesheet.href = `./css/infrabel-${this.theme}-mode.min.css`;
    this.renderer.appendChild(this.document.head, this.stylesheet);
    if (!prevStylesheet) return;
    fromEvent(this.stylesheet, 'load')
      .pipe(take(1))
      .subscribe(() => {
        prevStylesheet.remove();
      });
  }
}

