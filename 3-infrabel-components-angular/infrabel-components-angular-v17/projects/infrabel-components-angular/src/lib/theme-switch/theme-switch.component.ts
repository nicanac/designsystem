import { DOCUMENT } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  Renderer2,
  model,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';
import { fromEvent, take } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { Theme, ThemeSwitchService } from './theme-switch.service';

@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [InputSwitchModule, FormsModule],
  templateUrl: './theme-switch.component.html',
})
export class ThemeSwitchComponent implements OnInit {
  theme = model<Theme>();
  themeChange = output<Theme>();
  isDarkTheme = false;

  private window: Window;
  private stylesheet: HTMLLinkElement;
  private isAnimationFrozen = false;
  private isThemeForced = false;
  private destroy$ = InfUtils.destroy();
  private oldTheme: Theme;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private themeService: ThemeSwitchService,
    private renderer: Renderer2,
  ) {
    this.window = document.defaultView;
    // effect(() => {
    //   const theme = this.theme();
    //   if (theme && theme !== this.oldTheme) {
    //     console.log('effect', theme, this.oldTheme);
    //     this.setStylesheet();
    //   }
    // });
  }

  ngOnInit(): void {
    this.stylesheet = this.document?.getElementById(
      'style-mode',
    ) as HTMLLinkElement;

    this.initTheme();
    if (!this.stylesheet && this.theme()) {
      this.setStylesheet();
    }
  }

  switchTheme() {
    this.freezeAnimations();
    console.log('switch');

    const theme = this.isDarkTheme ? 'dark' : 'light';
    this.setTheme(theme);
    this.setStylesheet();
    setTimeout(() => {
      this.freezeAnimations(false);
    }, 1000);
  }

  private initTheme(): void {
    if (this.isThemeForced) {
      return;
    }

    const localStorageThemePref = this.themeService.getTheme();
    const themeMediaPreference = this.window.matchMedia(
      '(prefers-color-scheme: light)',
    ).matches
      ? 'light'
      : 'dark';

    fromEvent(this.window.matchMedia('(prefers-color-scheme: light)'), 'change')
      .pipe(this.destroy$())
      .subscribe((e: MediaQueryListEvent) => {
        this.listenOSModeChanges(e);
      });

    this.themeService.theme$.pipe(this.destroy$()).subscribe((t: Theme) => {
      this.setTheme(t, false);
    });

    if (!!localStorageThemePref) {
      this.setTheme(localStorageThemePref, false);
      return;
    }
    if (!!themeMediaPreference) {
      this.setTheme(themeMediaPreference);
      return;
    }
    this.setTheme('light');
  }

  private listenOSModeChanges(e: MediaQueryListEvent) {
    this.setTheme(e.matches ? 'light' : 'dark');
  }

  private setTheme(theme: Theme, changeLocalStorage = true) {
    this.isDarkTheme = theme === 'dark';
    if (theme && this.oldTheme !== theme) {
      this.oldTheme = theme;
      this.theme.set(theme);
      if (changeLocalStorage) this.themeService.setTheme(theme);
    }
  }

  private setStylesheet() {
    const oldStylesheet = this.stylesheet;
    this.stylesheet = this.document.createElement('link');
    this.stylesheet.id = 'style-mode';
    this.stylesheet.rel = 'stylesheet';
    this.stylesheet.href = `./css/infrabel-${this.theme()}-mode.min.css`;
    this.document.head.appendChild(this.stylesheet);
    if (!oldStylesheet) return;
    fromEvent(this.stylesheet, 'load')
      .pipe(take(1))
      .subscribe(() => {
        oldStylesheet.remove();
      });
  }

  private freezeAnimations(init = true) {
    if (!init) {
      this.renderer.removeClass(this.document.body, 'freeze-animation');
      this.isAnimationFrozen = false;
    } else {
      if (!this.isAnimationFrozen) {
        this.renderer.addClass(this.document.body, 'freeze-animation');
        this.isAnimationFrozen = true;
      }
    }
  }
}

