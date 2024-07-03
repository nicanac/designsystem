import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  OnInit,
  Renderer2,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InfUtils } from '../inf-utils';
import { Theme, ThemeSwitchService } from './theme-switch.service';
import { filter } from 'rxjs';

@Component({
  selector: 'inf-theme-switch',
  standalone: true,
  imports: [InputSwitchModule, FormsModule],
  templateUrl: './theme-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeSwitchComponent implements OnInit {
  isDarkTheme = false;

  private isAnimationFrozen = false;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private themeService: ThemeSwitchService,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.themeService.setStylesheet(
      this.document?.getElementById('style-mode') as HTMLLinkElement,
    );

    this.themeService.theme$
      .pipe(
        filter((t) => t !== this.themeService.prevTheme),
        this.destroy$(),
      )
      .subscribe((t: Theme) => {
        console.log('set');
        this.setTheme(t);
      });
  }

  switchTheme() {
    this.freezeAnimations();
    const theme = this.isDarkTheme ? 'dark' : 'light';
    this.setTheme(theme);
    setTimeout(() => {
      this.freezeAnimations(false);
    }, 1000);
  }

  private setTheme(theme: Theme) {
    console.log('set2');
    this.isDarkTheme = theme === 'dark';
    this.themeService.setTheme(theme);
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

