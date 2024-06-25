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
  private duplicatedStylesheet: HTMLLinkElement;
  private isAnimationFrozen = false;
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
    this.freezeAnimations();
    
    const theme = this.isLightTheme ? 'light' : 'dark';
    this.setTheme(theme);
    this.setnewStylesheet(theme);
    this.changeTheme.emit(theme);
    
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
    this.isLightTheme = theme === 'light';
    if (changeLocalStorage) this.themeService.setTheme(theme);
  }

  private createStyleSheetHTMLTag() {
    this.stylesheet = this.document.createElement('link');
    this.stylesheet.id = 'style-mode';
    this.stylesheet.rel = 'stylesheet';
    this.document.head.appendChild(this.stylesheet);
  }

  private setnewStylesheet(theme: Theme) {
    const oldStylesheet = this.document?.getElementById(
      'style-mode',
    );
    this.duplicatedStylesheet = this.document.createElement('link');
    this.duplicatedStylesheet.rel = 'stylesheet';
    this.duplicatedStylesheet.id = 'style-mode';
    this.renderer.setAttribute(
      this.duplicatedStylesheet,
      'href',
      `./css/infrabel-${!this.isLightTheme ? 'light' : 'dark'}-mode.min.css`,
    );

    if (oldStylesheet) {
      oldStylesheet.insertAdjacentElement('afterend', this.duplicatedStylesheet);
  
      setTimeout(() => {
        oldStylesheet.remove();
      }, 100);
    }
  }

  private freezeAnimations(init = true) {
    if (!init) {
      this.renderer.removeClass(this.document.body, 'freeze-animation');
      this.isAnimationFrozen = false;
    }
    else {
      if(!this.isAnimationFrozen) {
        this.renderer.addClass(this.document.body, 'freeze-animation');
        this.isAnimationFrozen = true;
      }
    }
  }
}

