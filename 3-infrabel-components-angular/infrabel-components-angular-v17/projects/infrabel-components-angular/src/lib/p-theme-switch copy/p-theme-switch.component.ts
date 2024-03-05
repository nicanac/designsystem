import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InfUtils } from '../inf-utils';
import { fromEvent } from 'rxjs';
type Theme = 'dark' | 'light';

@Component({
  selector: 'inf-p-theme-switch',
  standalone: true,
  imports: [CommonModule, InputSwitchModule, FormsModule],
  templateUrl: './p-theme-switch.component.html',
})
export class PThemeSwitchComponent implements OnInit, OnDestroy {
  @Output() changeTheme: EventEmitter<Theme> = new EventEmitter();
  themeKey = 'inf-theme';
  isLightTheme = true;
  isThemeForced = false;
  defaultTheme: any;
  window: Window;
  stylesheet: HTMLLinkElement;
  mediaQuery: MediaQueryList;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
  ) {
    this.window = document.defaultView;
    this.mediaQuery = this.window.matchMedia('(prefers-color-scheme: light)');
  }

  @Input() set theme(val: Theme) {
    this.setTheme(val);
    this.isThemeForced = true;
  }

  ngOnInit(): void {
    this.stylesheet = this.document?.getElementById(
      'style-mode',
    ) as HTMLLinkElement;
    if (!this.stylesheet) {
      this.createStyleSheetTag();
    }
    this.initTheme();
  }

  initTheme(): void {
    if (!this.isThemeForced) {
      fromEvent(
        this.window.matchMedia('(prefers-color-scheme: light)'),
        'change',
      )
        .pipe(this.destroy$())
        .subscribe((e: MediaQueryListEvent) => {
          this.listenMediaChanges(e);
        });

      const localStorageThemePref = <Theme>(
        this.window.localStorage.getItem(this.themeKey)
      );
      const themeMediaPreference = this.window.matchMedia(
        '(prefers-color-scheme: light)',
      ).matches
        ? 'light'
        : 'dark';

      if (!!localStorageThemePref) {
        this.setTheme(localStorageThemePref);
      } else if (!!themeMediaPreference) {
        this.setTheme(themeMediaPreference);
      } else {
        this.setStylesheet('light');
      }
    }
  }

  listenMediaChanges(e: MediaQueryListEvent) {
    this.setTheme(e.matches ? 'light' : 'dark');
  }

  setTheme(theme: Theme) {
    this.isLightTheme = theme === 'light';
    this.window.localStorage.setItem(this.themeKey, theme);
    this.setStylesheet(theme);
  }

  switchTheme() {
    const theme = this.isLightTheme ? 'light' : 'dark';
    this.setTheme(theme);
    this.changeTheme.emit(theme);
  }

  ngOnDestroy(): void {
    this.mediaQuery.removeEventListener('change', this.listenMediaChanges);
  }

  private createStyleSheetTag() {
    this.isLightTheme = true;
    this.stylesheet = this.document.createElement('link');
    this.stylesheet.id = 'style-mode';
    this.stylesheet.rel = 'stylesheet';
    this.document.head.appendChild(this.stylesheet);
  }

  private setStylesheet(theme: Theme) {
    this.renderer.setAttribute(
      this.stylesheet,
      'href',
      `./css/infrabel-${theme}-mode.min.css`,
    );
  }
}

