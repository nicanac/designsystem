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
  /**
   * Represents the current theme as an observable stream.
   */
  theme$: BehaviorSubject<Theme>;

  private destroy$ = InfUtils.destroy();
  private window: Window;
  private stylesheet: HTMLLinkElement;
  private renderer: Renderer2;
  private _prevTheme: Theme;

  /**
   * Constructs a new instance of the ThemeSwitchService. Subscribe to the window matchmedia change event to set the current theme.
   *
   * @param document - The document object representing the current HTML document.
   * @param rendererFactory - The renderer factory used to create a renderer.
   */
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

  /**
   * Gets the previous theme.
   * @returns The previous theme.
   */
  get prevTheme(): Theme {
    return this._prevTheme;
  }
  /**
   * Sets the previous theme.
   *
   * @param {Theme} theme - The previous theme to set.
   */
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
    this.updateBodyClass(theme);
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
  
  /**
 * Updates the class on the body element to reflect the current theme.
 * @param theme - The theme to be applied.
 */
  private updateBodyClass(theme: Theme): void {
    const body = this.document.body;
    const currentThemeClass = `inftheme-${theme}`;
    const oppositeThemeClass = theme === 'light' ? 'inftheme-dark' : 'inftheme-light';
  
    // Remove the opposite theme class
    this.renderer.removeClass(body, oppositeThemeClass);
  
    // Add the current theme class
    this.renderer.addClass(body, currentThemeClass);
  }

  /**
   * Updates the stylesheet by creating a new link element and appending it to the document head.
   * If a previous stylesheet exists, it is removed after the new stylesheet is loaded.
   */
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

