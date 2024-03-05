import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';
import { fromEvent } from 'rxjs';
import { InfUtils } from '../inf-utils';
type Theme = 'dark' | 'light';

@Component({
  selector: 'inf-p-theme-switch',
  standalone: true,
  imports: [CommonModule, InputSwitchModule, FormsModule],
  templateUrl: './p-theme-switch.component.html',
})
export class PThemeSwitchComponent implements OnInit {
  @Output() changeTheme: EventEmitter<Theme> = new EventEmitter();
  localStorageThemeKey = 'inf-theme';
  window: Window;
  stylesheet: HTMLLinkElement;
  isLightTheme = false;
  isThemeForced = false;
  defaultTheme: any;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
  ) {
    this.window = document.defaultView;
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
      this.createStyleSheetHTMLTag();
    }
    this.initTheme();
  }

  switchTheme() {
    const theme = this.isLightTheme ? 'light' : 'dark';
    this.setTheme(theme);
    this.changeTheme.emit(theme);
  }

  private initTheme(): void {
    if (!this.isThemeForced) {
      fromEvent(
        this.window.matchMedia('(prefers-color-scheme: light)'),
        'change',
      )
        .pipe(this.destroy$())
        .subscribe((e: MediaQueryListEvent) => {
          this.listenOSModeChanges(e);
        });

      const localStorageThemePref = <Theme>(
        this.window.localStorage.getItem(this.localStorageThemeKey)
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
        this.isLightTheme = true;
        this.setStylesheet('light');
      }
    }
  }

  private listenOSModeChanges(e: MediaQueryListEvent) {
    this.setTheme(e.matches ? 'light' : 'dark');
  }

  private setTheme(theme: Theme) {
    this.isLightTheme = theme === 'light';
    this.window.localStorage.setItem(this.localStorageThemeKey, theme);
    this.setStylesheet(theme);
  }

  private createStyleSheetHTMLTag() {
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

