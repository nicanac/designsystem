
import { Component, Inject, Renderer2 } from '@angular/core';
import { PThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { CommonModule, DOCUMENT } from '@angular/common';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [CommonModule, PThemeSwitchComponent, ButtonModule],
  templateUrl: './theme-switch.component.html'
})
export class ThemeSwitchComponent {
  isTheme = '';
  getTheme: string = '';
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
  ) {}
  onThemeStatusChange(val: any): void {
    this.getTheme = val;
    
  }
  btnClick(): void {
    console.log('theme output', this.getTheme);
    this.changeTheme(this.getTheme);
  }
  private changeTheme(theme: string): void {
    const tt = this.getOppositeTheme(theme);
    
    const stylesheet = this.document?.getElementById(
      'style-mode',
    ) as HTMLLinkElement;
    console.log('get href', stylesheet);
    this.renderer?.setAttribute(
      stylesheet,
      'href',
      `./css/infrabel-${tt}-mode.min.css`,
    );
  }
  private getOppositeTheme(currentTheme: string): string {
    //return currentTheme === 'light' ? 'dark' : 'light';
    if (currentTheme === 'light') {
      this.isTheme = 'light';
      return 'dark';
    } else {
      this.isTheme = 'dark';
      return 'light';
    }
  }
}
