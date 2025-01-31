import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  OnInit,
  Renderer2,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InfUtils } from '../inf-utils';
import { Theme, ThemeSwitchService } from './theme-switch.service';

/**
 * Represents a theme switch component. If no theme has been previously selected and if OS has no selected mode, default theme is light.
 * Uses ThemeSwitchService to get the current theme from LocalStorage and switch between light and dark mode.
 */
@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [InputSwitchModule, FormsModule],
  templateUrl: './theme-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeSwitchComponent implements OnInit {
  /**
   * Represents the current theme mode of the component.
   */
  isDarkTheme = signal(false);

  /**
   * Indicates whether the animation is frozen or not.
   */
  private isAnimationFrozen = false;
  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Creates an instance of ThemeSwitchComponent.
   * @param document - The document object.
   * @param themeService - The theme switch service.
   * @param renderer - The renderer object.
   */
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private themeService: ThemeSwitchService,
    private renderer: Renderer2,
  ) {}

  /**
   * Initializes the component: set stylesheet and subscribe to theme changes.
   */
  ngOnInit(): void {
    this.themeService.theme$.pipe(this.destroy$()).subscribe((t: Theme) => {
      this.isDarkTheme.set(t === 'dark');
      this.setTheme(t);
    });
    this.themeService.setStylesheet(
      this.document?.getElementById('style-mode') as HTMLLinkElement,
    );
  }

  /**
   * Switches the theme.
   */
  switchTheme() {
    this.freezeAnimations();
    const theme = this.isDarkTheme() ? 'dark' : 'light';
    this.setTheme(theme);
    setTimeout(() => {
      this.freezeAnimations(false);
    }, 1000);
  }

  /**
   * Sets the theme.
   * @param theme The theme to set.
   */
  private setTheme(theme: Theme) {
    if (theme !== this.themeService.prevTheme)
      this.themeService.setTheme(theme);
  }
  /**
   * Freezes the animations. because the animations are not working properly when the theme is switched.
   * @param init boolean value indicating whether the animations should be frozen.
   */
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

