import {
  Directive,
  HostListener,
  Input,
  HostBinding,
  ElementRef,
} from '@angular/core';
import { ThemeSwitchService } from '../theme-switch/theme-switch.service';
import { InfUtils } from '../inf-utils';
import { FirstCapPipe } from '../pipes/first-cap.pipe';

@Directive({
  selector: '[infFallbackImage]',
  standalone: true,
})
export class FallbackImageDirective {
  @HostBinding('src')
  @Input()
  public src: string;

  @Input({ required: true })
  default: string;

  @Input()
  size = 'L';
  private hasError = false;
  private destroy$ = InfUtils.destroy();

  constructor(
    private el: ElementRef,
    private themeSwitchService: ThemeSwitchService,
  ) {
    this.themeSwitchService.theme$
      .pipe(this.destroy$())
      .subscribe(() => this.changeImg());
  }

  @HostListener('error')
  onError() {
    if (this.src === this.default) this.default = undefined;
    this.hasError = true;
    this.changeImg();
  }

  private changeImg() {
    if (this.hasError) {
      const t = new FirstCapPipe().transform(
        this.themeSwitchService.getTheme(),
      );
      this.src =
        this.default ||
        `assets/images/${t}_Image-${this.size.toUpperCase()}.png`;
    }
  }
}

