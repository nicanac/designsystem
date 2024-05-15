import { DOCUMENT } from '@angular/common';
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
import { Theme, ThemeSwitchService } from './theme-switch.service';

@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [InputSwitchModule, FormsModule],
  templateUrl: './theme-switch.component.html',
})
export class ThemeSwitchComponent implements OnInit {
  @Output() changeTheme: EventEmitter<Theme> = new EventEmitter();

  isLightTheme = false;

  private window: Window;
  private stylesheet: HTMLLinkElement;
  private styleTag: HTMLStyleElement;
  private isAnimationForced = false;
  private isThemeForced = false;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private themeService: ThemeSwitchService,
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
    this.resetAnimationTiming();
    
    const theme = this.isLightTheme ? 'light' : 'dark';
    this.setTheme(theme);
    this.changeTheme.emit(theme);
    
    setTimeout(() => {
      this.resetAnimationTiming(false);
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
    this.isLightTheme = theme === 'light';
    this.setStylesheet(theme);
    if (changeLocalStorage) this.themeService.setTheme(theme);
  }

  private createStyleSheetHTMLTag() {
    this.stylesheet = this.document.createElement('link');
    this.stylesheet.id = 'style-mode';
    this.stylesheet.rel = 'stylesheet';
    this.document.head.appendChild(this.stylesheet);
  }

  private resetAnimationTiming(init = true) {
    if (!init) {
      this.styleTag.remove();
      this.isAnimationForced = false;
    }
    else {
      if(!this.isAnimationForced) {
        this.styleTag = this.document.createElement('style');
        this.styleTag.id = 'style-reset-animation';
        this.styleTag.innerHTML = ' * { transition: all 0s linear !important; } ';
        this.document.head.appendChild(this.styleTag);
        this.isAnimationForced = true;
      }
    }
  }

  private setStylesheet(theme: Theme) {
    this.renderer.setAttribute(
      this.stylesheet,
      'href',
      `./css/infrabel-${theme}-mode.min.css`,
    );
  }
}

