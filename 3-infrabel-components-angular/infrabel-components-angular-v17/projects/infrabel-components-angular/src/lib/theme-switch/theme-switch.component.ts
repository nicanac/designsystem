import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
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
import { StorageKey } from '../storage-key.enum';
import { ThemeSwitchService } from './theme-switch.service';
type Theme = 'dark' | 'light';

@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [InputSwitchModule, FormsModule],
  templateUrl: './theme-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeSwitchComponent implements OnInit {
  @Output() changeTheme: EventEmitter<Theme> = new EventEmitter();

  isLightTheme = false;

  private window: Window;
  private stylesheet: HTMLLinkElement;
  private isThemeForced = false;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    private themeSwitchService: ThemeSwitchService,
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
    if (this.isThemeForced) {
      return;
    }

    const localStorageThemePref = <Theme>(
      this.window.localStorage.getItem(StorageKey.THEME)
    );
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

    if (!!localStorageThemePref) {
      this.setTheme(localStorageThemePref);
      return;
    }
    if (!!themeMediaPreference) {
      this.setTheme(themeMediaPreference);
      return;
    }
    this.isLightTheme = true;
    this.setStylesheet('light');
  }

  private listenOSModeChanges(e: MediaQueryListEvent) {
    this.setTheme(e.matches ? 'light' : 'dark');
  }

  private setTheme(theme: Theme) {
    this.isLightTheme = theme === 'light';
    this.window.localStorage.setItem(StorageKey.THEME, theme);
    this.setStylesheet(theme);
    this.themeSwitchService.themeChanged$.next(true);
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

