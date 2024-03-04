import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  Inject,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';

@Component({
  selector: 'inf-p-theme-switch',
  standalone: true,
  imports: [CommonModule, InputSwitchModule, FormsModule],
  templateUrl: './p-theme-switch.component.html'
})
export class PThemeSwitchComponent {
  /* Those variables are initializes with light theme. */
  themeKey = 'inf-theme';
  lightTheme = 'light';
  isLightTheme = true;
  isChecked = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.initTheme();
  }

  /* Get the preference theme or the dowload theme. */
  initTheme(): void {
    if (this.getCurrentThemeRef()) {
      this.getThemeFromLocalStorage() ?? this.putMediaPreference();
      const currentTheme =
        this.getThemeFromLocalStorage() ??
        this.getCurrentTheme(this.isLightThemeCheck());

      if (!currentTheme) {
        console.log('css file not found, please contact support');
        return;
      }
      this.changeTheme(currentTheme);
      this.setThemeInLocalStorage(currentTheme);
      this.isChecked = currentTheme == this.lightTheme;
      return;
    }
    console.log('css file not found, please contact support');
  }

  /* Switch between the two availables themes. */
  switchTheme(): void {
    this.isLightTheme = !this.isLightThemeCheck();
    let currentTheme = this.getCurrentTheme(this.isLightTheme);
    this.changeTheme(currentTheme);
    this.setThemeInLocalStorage(currentTheme);
  }

  /* Apply the choosen theme. */
  private changeTheme(theme: string): void {
    const stylesheet = this.document?.getElementById(
      'style-mode',
    ) as HTMLLinkElement;
    this.renderer?.setAttribute(
      stylesheet,
      'href',
      `./css/infrabel-${theme}-mode.min.css`,
    );
  }

  /* Get the downloaded theme. */
  private getCurrentThemeRef(): string {
    const currentTheme =
      this.document?.getElementById('style-mode')?.getAttribute('href') ?? null;
    return currentTheme;
  }

  /* Put the user's media preference: depends on the browser used (Windows or navigator) */
  private putMediaPreference(): void {
    const prefersLightMode = window.matchMedia(
      '(prefers-color-scheme: light)',
    ).matches;
    this.setThemeInLocalStorage(this.getCurrentTheme(prefersLightMode));
  }

  /* Check if the default theme is light or not. */
  private isLightThemeCheck(): boolean {
    return this.getCurrentThemeRef()?.includes(this.lightTheme) ?? false;
  }

  /* Get the name of the current theme. */
  private getCurrentTheme(isLightTheme: boolean): string {
    return isLightTheme ? 'light' : 'dark';
  }

  /* Get the theme preference from the local storage. */
  private getThemeFromLocalStorage(): string {
    return localStorage.getItem(this.themeKey);
  }

  /* Set the new preference theme in the local after switch between themes. */
  private setThemeInLocalStorage(value: string): void {
    localStorage.setItem(this.themeKey, value);
  }
}
