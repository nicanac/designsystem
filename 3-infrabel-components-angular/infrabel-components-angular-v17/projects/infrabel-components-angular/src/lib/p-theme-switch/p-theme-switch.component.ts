import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, Renderer2 } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';

@Component({
  selector: 'inf-p-theme-switch',
  standalone: true,
  imports: [CommonModule, InputSwitchModule, FormsModule],
  templateUrl: './p-theme-switch.component.html',
  styleUrl: './p-theme-switch.component.scss',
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

  /* Get the preference theme or the dowload theme. */
  ngOnInit(): void {
    if (this.getCurrentThemeRef()) {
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
    const currentTheme = this.getCurrentTheme(this.isLightTheme);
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

  /* Check if the downloaded theme is light or not. */
  private isLightThemeCheck(): boolean {
    return this.getCurrentThemeRef()?.includes(this.lightTheme) ?? false;
  }

  /* Get the name of the downloaded theme. */
  private getCurrentTheme(isLightTheme: boolean): string {
    return isLightTheme ? 'light' : 'dark';
  }

  /* Get the theme preference from the session storage. */
  private getThemeFromLocalStorage(): string {
    return localStorage.getItem(this.themeKey);
  }

  /* Set the new preference theme after switch between themes. */
  private setThemeInLocalStorage(value: string): void {
    localStorage.setItem(this.themeKey, value);
  }
}
